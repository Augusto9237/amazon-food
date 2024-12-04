'use client'
import { useRouter } from 'next/navigation'
import { Button } from './ui/button'
import { ChevronLeft } from 'lucide-react'
export function ButtonBack() {
    const router = useRouter()
    return (
        <Button onClick={() => router.back()} size="icon" className="rounded-full text-base h-8 w-8 bg-transparent hover:bg-secondary/50 hover:text-foreground">
            <ChevronLeft size={25} />
        </Button>
    )
}