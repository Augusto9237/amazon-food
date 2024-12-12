'use client'
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

export function InputSearch() {
    const [searchString, setSearchString] = useState('')
    const searchParams = useSearchParams()
    const pathname = usePathname()
    const { replace } = useRouter()

    function handleChange() {
        const params = new URLSearchParams()
        if (searchString) {
            params.set('search', searchString)
        }
        replace(`/search?${params.toString()}`)
    }

    return (
        <div className="flex w-full relative">
            <Input placeholder="Buscar produtos" className="bg-secondary" onChange={(e) => setSearchString(e.target.value)}/>
            <Button size="icon" className="absolute right-0" onClick={handleChange}>
                <Search size={18} />
            </Button>
        </div>
    )
}