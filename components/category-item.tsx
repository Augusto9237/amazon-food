import Link from "next/link";

export function CategoryItem() {
    return (
        <Link href="/category" className="flex flex-col gap-1 items-center justify-center">
            <div className="w-16 h-16 bg-background rounded-full shadow-lg shadow-background-100 flex justify-center items-center p-1.5 overflow-hidden">
                <img className="w-full h-auto" src={"https://www.fornodeminas.com.br/wp-content/uploads/2021/07/Coxinha-35g-Frango-975x1080.png"} alt="Entradas" />
            </div>
            <span className="text-secondary-foreground font-semibold text-sm">Entradas</span>
        </Link>
    )
}