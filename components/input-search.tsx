import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search } from "lucide-react";

export async function InputSearch() {
    return (
        <div className="flex w-full relative">
            <Input placeholder="Buscar produtos" className="bg-secondary" />
            <Button size="icon" className="absolute right-0">
                <Search size={18}/>
            </Button>
        </div>
    )
}