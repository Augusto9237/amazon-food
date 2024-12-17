'use client'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { Heart } from 'lucide-react'
import { createFavorites, deleteFavorites, getFavoriteById } from '@/lib/firebase/firestore'
import { DocumentData } from 'firebase/firestore'
import { useUser } from '@/hooks/use-User'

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
                    const data = await getFavoriteById(productId, 'augusto.souza8330@gmail.com');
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

    }, [productId]);



    async function handleAddFavorite() {
        // if (session) {
            const data: DocumentData = await createFavorites({ productId: productId, customerEmail: 'augusto.souza8330@gmail.com' })

            if (data) {
                setIsFavoriteId(data.id)
                setIsProductFavoriteId(data.productId)
            }
        // }
    }

    async function handleDeleteFavorite() {
        if (isFavoriteId) {
            await deleteFavorites(isFavoriteId)
            setIsProductFavoriteId(null)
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
