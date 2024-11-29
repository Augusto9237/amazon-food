'use client'
import { useRouter } from 'next/navigation'
import { Button } from './ui/button'
import { ChevronLeft } from 'lucide-react'
export function ButtonBack() {
    const router = useRouter()
    return (
        <Button onClick={() => router.back()} size="icon" variant="secondary" className="rounded-full bg-secondary/50 hover:bg-secondary/70 absolute top-5 left-5">
            <ChevronLeft size={20} />
        </Button>
    )
}