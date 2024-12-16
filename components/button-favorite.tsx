'use client'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { Heart } from 'lucide-react'
import { createFavorites, getFavoriteById } from '@/lib/firebase/firestore'
import { DocumentData } from 'firebase/firestore'
import { useUser } from '@/hooks/use-User'

interface ButtonFavoriteProps {
    productId: string
}


export default function ButtonFavorite({ productId }: ButtonFavoriteProps) {
    const [isProductFavoriteId, setIsProductFavoriteId] = useState<string>('')
    const [isFavoriteId, setIsFavoriteId] = useState<string>('')
    const session = useUser()

    useEffect(() => {
        // Função assíncrona dentro do useEffect
        const fetchFavorite = async () => {
            if (productId) {
                try {
                    const data = await getFavoriteById(productId);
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
            // Limpa o estado quando o componente for desmontado
            setIsProductFavoriteId('');
        };

    }, [productId]);



    async function handleAddFavorite() {
        if (session) {
            const data: DocumentData = await createFavorites({ productId: productId, customerEmail: session.email! })

            if (data) {
                setIsProductFavoriteId(data.id)
            }
        }
    }

    return (
        <Button size="icon" variant={'ghost'} className="rounded-full" onClick={handleAddFavorite}>
            <Heart className={isProductFavoriteId === productId ? 'fill-primary' : 'fill-none'} />
        </Button>
    )
}
