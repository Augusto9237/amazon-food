'use client';
import clsx from 'clsx';
import { useRouter, usePathname } from 'next/navigation'
import { ReactNode } from 'react'
import { Button } from './ui/button';

interface ActiveLinkProps {
    children: ReactNode;
    href: string
}


export function ActiveLink({ children, href }: ActiveLinkProps) {
    const router = useRouter()
    const path = usePathname()
    const style = clsx('relative flex flex-col text-center items-center rounded-none border-b-2 border-transparent', path === href ? 'text-primary border-b-2 border-primary' : 'text-secondary-foreground')

    const handleClick = (e: { preventDefault: () => void; }) => {
        e.preventDefault()
        router.push(href)
    }

    return (
        <Button size="icon" variant="link" onClick={handleClick} className={style}>
            {children}
        </Button>
    )
}