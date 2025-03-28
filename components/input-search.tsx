'use client'
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";



export function InputSearch() {
    const [searchString, setSearchString] = useState('')
    const { replace } = useRouter()
    const [screenWidth, setScreenWidth] = useState<number>(0);

    useEffect(() => {
        // Apenas executa no lado do cliente
        if (typeof window !== 'undefined') {
            setScreenWidth(window.innerWidth);

            // Função para atualizar a largura da tela
            const handleResize = () => {
                setScreenWidth(window.innerWidth);
            };

            // Adicionar o event listener para o redimensionamento da janela
            window.addEventListener('resize', handleResize);

            // Limpar o event listener quando o componente for desmontado
            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }
    }, []);

    function handleChange() {
        const params = new URLSearchParams()
        if (searchString) {
            params.set('search', searchString)
        }
        replace(`/search?${params.toString()}`)
    }

    return (
        <div
            className="flex w-full min-w-full relative"
            style={{ maxWidth: screenWidth }} // Limita a largura para a largura da tela
        >
            <Input placeholder="Pesquisar produtos" onChange={(e) => setSearchString(e.target.value)} />
            <Button size="icon" className="absolute right-0" onClick={handleChange}>
                <Search size={18} />
            </Button>
        </div>
    )
}