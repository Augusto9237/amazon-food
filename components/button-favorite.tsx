'use client'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { Heart } from 'lucide-react'
import { createFavorites, deleteFavorites, getFavoriteById } from '@/lib/firebase/firestore'
import { DocumentData } from 'firebase/firestore'
import { useUser } from '@/hooks/use-User'
import { toast } from '@/hooks/use-toast'

interface ButtonFavoriteProps {
    productId: string
}


export default function ButtonFavorite({ productId }: ButtonFavoriteProps) {
    const [isProductFavoriteId, setIsProductFavoriteId] = useState<string | null>(null)
    const [isFavoriteId, setIsFavoriteId] = useState<string | null>(null)
    const session = useUser()

    useEffect(() => {
        const fetchFavorite = async () => {
            if (productId) {
                try {
                    const data = await getFavoriteById(productId, session?.email);
                    if (data) {
                        setIsFavoriteId(data.id)
                        setIsProductFavoriteId(data.productId);
                    }
                } catch (error) {
                    console.error("Erro ao buscar favorito:", error);
                }
            }
        };

        fetchFavorite();
        return () => {
            setIsProductFavoriteId(null);
            setIsFavoriteId(null);
        };

    }, [productId, session?.email]);



    async function handleAddFavorite() {
        if (session) {
            const data: DocumentData = await createFavorites({ productId: productId, customerEmail: session.email! })

            if (data) {
                setIsFavoriteId(data.id)
                setIsProductFavoriteId(data.productId)
                toast({
                    title: 'Adicionado aos favoritos',
                    description: 'Produto adicionado aos favoritos',
                    variant: 'default'
                })
            }
        }
    }

    async function handleDeleteFavorite() {
        if (isFavoriteId) {
            await deleteFavorites(isFavoriteId)
            setIsProductFavoriteId(null)
            setIsFavoriteId(null);
            toast({
                title: 'Removido dos favoritos',
                description: 'Produto removido dos favoritos',
                variant: 'destructive'
            })
        }
    }

    return (
        <>
            {isFavoriteId ? (
                <Button size="icon" variant={'ghost'} className="rounded-full" onClick={handleDeleteFavorite}>
                    <Heart className={isProductFavoriteId === productId ? 'fill-primary' : 'fill-none'} />
                </Button>
            )
                :
                (
                    <Button size="icon" variant={'ghost'} className="rounded-full" onClick={handleAddFavorite}>
                        <Heart className={isProductFavoriteId === productId ? 'fill-primary' : 'fill-none'} />
                    </Button>
                )
            }
        </>
    )
}
