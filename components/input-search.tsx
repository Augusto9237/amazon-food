'use client'
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search } from "lucide-react";

export function InputSearch() {
    const searchParams = useSearchParams()
    const pathname = usePathname()
    const { replace } = useRouter()

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const params = new URLSearchParams
        const searchString = e.currentTarget.value;

        if (searchString) {
            params.set('search', searchString)
        }
        replace(`/search?${params.toString()}`)
    }

    return (
        <div className="flex w-full relative">
            <Input placeholder="Buscar produtos" className="bg-secondary" onChange={handleChange}/>
            <Button size="icon" className="absolute right-0">
                <Search size={18} />
            </Button>
        </div>
    )
}