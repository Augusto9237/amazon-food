'use client'

import { usePathname } from "next/navigation"
import { Separator } from "./ui/separator"
import { SidebarTrigger } from "./ui/sidebar"

export default function HeaderAdmin() {
    const path = usePathname()

    return (
        <header className=" flex h-[66px] justify-between shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2 px-4">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4" />
                <h1 className="text-lg font-semibold text-secondary-foreground">
                    {
                        path === "/admin" && "Dashboard" || path === "/admin/orders" && "Pedidos" || path === "/admin/products" && "Produtos" || path === "/admin/customers" && "Clientes" || path === "/admin/categories" && "Categorias" || path === "/admin/kds" && "Painel KDS" 
                    }
                </h1>
            </div>
            <div className="px-5">
                Olá! Augusto Sousa
            </div>
        </header>
    )
}
