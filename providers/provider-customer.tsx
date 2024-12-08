/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { ReactNode, useEffect, useState } from "react";
import { ContextCostumer } from "./context-customers";
import { useToast } from "@/hooks/use-toast";


export interface ProductType {
    id: string;
    name: string;
    subtitle: string;
    price: number | string;
    image: string;
    excludedIngredients: string[]
}


export interface CartItem {
    quantity: number;
    product: ProductType;
}

interface GlobalsProps {
    children: ReactNode;
}

export const ProviderCostumer = ({ children }: GlobalsProps) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isLoadingCart, setIsLoadingCart] = useState(true);
    const { toast } = useToast()
    // const { data } = useSession()
    // const { documents: orders, isLoading: loadingOrders, messagesStatus: status } = useGetDocsByEmail(data?.user?.email! as string);
    // // const params = useParams();
    // const tableId = params.table as string;
    // const [table, setTable] = useState('')

    // useEffect(() => {
    //     setTable(tableId);
    //     localStorage.setItem('tabId', tableId)
    // }, [])


    useEffect(() => {
        const cartLocal = localStorage.getItem('cartItems');
        setIsLoadingCart(false)
        if (cartLocal) return () => {
            const cart = JSON.parse(cartLocal);
            setCartItems(cart)
        }
        setIsLoadingCart(false)
    }, [isLoadingCart])

    // useEffect(() => {
    //     // if (status.id !== undefined && status.status !== undefined) {
    //     //     // if (status.status === 'todo') {
    //     //     //     toast.error(`O pedido id: ${status.id}, teve o status alterado para: Em espera`, {
    //     //     //         theme: 'colored',
    //     //     //         icon: ({ theme, type }) => <RiTimeFill size={20} color="#FFF" />
    //     //     //     })
    //     //     // }

    //     //     // if (status.status === 'inProgress') {
    //     //     //     toast.warning(`O pedido id: ${status.id}, teve o status alterado para: Em processo`, {
    //     //     //         theme: 'colored',
    //     //     //         icon: ({ theme, type }) => <MdRoomService size={20} color="#FFF" />
    //     //     //     })
    //     //     // }

    //     //     // if (status.status === 'done') {
    //     //     //     toast.info(`O pedido id: ${status.id}, teve o status alterado para: Pronto`, {
    //     //     //         theme: 'colored',
    //     //     //         icon: ({ theme, type }) => <RiCheckboxCircleFill size={20} color="#FFF" />
    //     //     //     })
    //     //     // }
    //     // }
    // }, [status])

    // function filterPromo(id: string): { promoPrice: number } {
    //     const promo = promotions.length > 0 ? promotions.filter((item) => item.productId === id) : [];
    //     return { promoPrice: promo[0]?.price }
    // }

    async function handleAddToCart(product: ProductType, quantity: number) {
        setCartItems((prevState) => {
            const itemIndex = prevState.findIndex(
                (carItem) => carItem.product.id === product.id
            );

            if (itemIndex < 0) {
                const newItem = {
                    quantity: quantity,
                    product,
                };
                const newCartItems = [...prevState, newItem];
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                toast({
                    title: "Produto adicionado ao carrinho",
                    description: `O produto ${product.name} foi adicionado com sucesso`,
                    variant: "success",
                })
                return newCartItems;
            }

            const newCartItems = [...prevState];
            const item = newCartItems[itemIndex];

            newCartItems[itemIndex] = {
                ...item,
                quantity: item.quantity + quantity,
                product: {
                    ...item.product,
                    excludedIngredients: product.excludedIngredients
                },
            };

            localStorage.setItem('cartItems', JSON.stringify(newCartItems));
            return newCartItems;
        });
    }


    function handleDecrementCartItem(product: ProductType) {
        setCartItems((prevState) => {
            const itemIndex = prevState.findIndex(
                (carItem) => carItem.product.id === product.id
            );

            const item = prevState[itemIndex];
            const newCartItems = [...prevState];

            if (item.quantity === 1) {
                newCartItems.splice(itemIndex, 1);
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                toast({
                    title: "Produto excluído do carrinho",
                    description: `O produto ${product.name} foi excluído com sucesso`,
                    variant: 'destructive',
                })
                return newCartItems;
            }

            newCartItems[itemIndex] = {
                ...item,
                quantity: item.quantity - 1,
            };
            localStorage.setItem('cartItems', JSON.stringify(newCartItems));
            return newCartItems;
        });
    }

    async function deleteCartItemById(array: CartItem[], productId: string) {
        try {
            setCartItems((_prevState) => {
                const deleteItem = array.filter(item => item.product.id !== productId);
                localStorage.setItem('cartItems', JSON.stringify(deleteItem));
                toast({
                    title: "Produto excluído do carrinho",
                    description: `O produto ${array.filter(item => item.product.id === productId)[0].product.name} foi excluído com sucesso`,
                    variant: "default",
                })

                return deleteItem
            })

        } catch (error) {
            console.log(error)
            toast({
                title: "Erro ao excluir produto do carrinho",
                description: "Ocorreu um erro ao excluir o produto do carrinho",
                variant: 'destructive',
            })
        }

    }

    // function filterProductItems(id: string): Product {
    //     const product = products.length > 0 ? products.filter((item) => item.id === id) : [];
    //     return {
    //         id: product[0]?.id,
    //         category: product[0]?.category,
    //         name: product[0]?.name,
    //         subtitle: product[0]?.subtitle,
    //         description: product[0]?.description,
    //         image: product[0]?.image,
    //         price: product[0]?.price,
    //         stock: product[0]?.stock
    //     }
    // }

    return (
        <ContextCostumer.Provider value={{
            cartItems,
            setCartItems,
            handleAddToCart,
            handleDecrementCartItem,
            deleteCartItemById,
            isLoadingCart,
            // loadingOrders,
            // status,
            // // filterPromo,
            // // filterProductItems,
            // table
        }}>
            {children}
        </ContextCostumer.Provider>
    )
}