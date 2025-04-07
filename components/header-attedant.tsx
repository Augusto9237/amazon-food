'use client'
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { SidebarTrigger } from "./ui/sidebar";
import { Skeleton } from "./ui/skeleton";

export default function HeaderAttendant() {
    const { data: authsession, status } = useSession()
    const path = usePathname();

    return (
        <header className="sticky top-0 flex shrink-0 items-center gap-2  bg-background p-4">
            <SidebarTrigger />
            <h1 className="font-semibold text-lg leading-none text-secondary-foreground">
                {
                    (path === "/attendant" && "Home") ||
                    (path === "/attendant/orders" && "Pedidos") ||
                    (path === "/attendant/tables" && "Mesas")
                }
            </h1>

            <div className="flex-1 w-full flex justify-end">
                {status === 'loading' && <Skeleton className="w-40 h-[18px]" />}
                {status === "authenticated" && (
                    <h1>Olá! {authsession?.user?.name}</h1>
                )}
            </div>
        </header>
    )
}