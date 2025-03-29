'use client';
import clsx from 'clsx';
import { useRouter, usePathname } from 'next/navigation'
import { ReactNode, useContext } from 'react'
import { Button } from './ui/button';
import { ContextCostumer } from '@/providers/context-customers';

interface ActiveLinkProps {
    children: ReactNode;
    href: string
}


export function ActiveLink({ children, href }: ActiveLinkProps) {
    const { cartItems, tableData } = useContext(ContextCostumer);
    const router = useRouter()
    const path = usePathname()
    const style = clsx('relative flex flex-col text-center items-center rounded-none border-b-2 border-transparent', path === href ? 'text-primary border-b-2 border-primary' : 'text-secondary-foreground')

    const handleClick = (e: { preventDefault: () => void; }) => {
        e.preventDefault()
        router.push(href)
    }

    return (
        <Button size="icon" variant="link" onClick={handleClick} className={style}>
            {href === `/${tableData?.id}/cart` && cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-background px-1 rounded-full text-xs">
                    {cartItems.length}
                </span>
            )}
            {children}
        </Button>
    )
}