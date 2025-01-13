'use client'

import { usePathname } from "next/navigation"
import { Separator } from "./ui/separator"
import { SidebarTrigger } from "./ui/sidebar"
import { useEffect } from "react"
import { getOrdersSnapshot } from "@/lib/firebase/firestore"
import { DocumentData } from "firebase/firestore"
import toast from "react-hot-toast"
import { BellRing, CircleCheckBig, CookingPot } from "lucide-react"
import { Badge } from "./ui/badge"

export default function HeaderAdmin() {
    const path = usePathname()

    useEffect(() => {
        const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
            if (data.changes[0]?.type === "added") {
                toast.custom(
                    <Badge variant="finished" className="items-center gap-2 p-4">
                        <BellRing size={16} />
                        <span>
                            Novo pedido recebido Nº {data.changes[0].doc.numberOrder}
                        </span>
                    </Badge>
                );
            }

            if (data.changes[0]?.type === "modified") {
                if (data.changes[0].doc.status === 'inPreparation') {
                    toast.custom(
                        <Badge variant="sent" className="items-center gap-2 p-4">
                            <CookingPot size={16} />
                            <span>
                                Pedido Nº {data.changes[0].doc.numberOrder} em Preparação
                            </span>
                        </Badge>
                    );
                } else if (data.changes[0].doc.status === 'ready') {
                    toast.custom(
                        <Badge variant="success" className="items-center gap-2 p-4">
                            <CircleCheckBig size={16} />
                            <span>
                                Pedido Nº {data.changes[0].doc.numberOrder} está Pronto
                            </span>
                        </Badge>
                    );
                }
            }
        });

        return () => {
            if (unsubscribe) {
                unsubscribe();

            }
        };
    }, []);

    return (
        <header className=" flex h-[66px] justify-between shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2 px-4">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4" />
                <h1 className="text-lg font-semibold text-secondary-foreground">
                    {
                        path === "/admin" && "Dashboard" || path === "/admin/orders" && "Pedidos" || path === "/admin/products" && "Produtos" || path === "/admin/customers" && "Clientes" || path === "/admin/categories" && "Categorias" || path === "/admin/kds" && "Painel KDS" ||
                        path === "/admin/promotions" && "Promoções" || path === "/admin/tables" && "Mesas"
                    }
                </h1>
            </div>
            <div className="px-5">
                Olá! Augusto Sousa
            </div>
        </header>
    )
}
