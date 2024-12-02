"use client"
import { Card } from "./ui/card";
import { usePathname } from 'next/navigation'

import {
    Sheet,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "./ui/button";
import { CircleDollarSign, Heart, LogInIcon, MenuIcon, ScrollText } from "lucide-react";
import { Separator } from "./ui/separator";
import Link from "next/link";


export function Header() {
    const path = usePathname()

    if (path === '/product') return null;

    return (
        <Card className='fixed z-10 top-0 left-0 right-0 backdrop-blur-md bg-background/50 rounded-none border-none'>
            <div className="flex justify-between w-full max-w-screen-lg items-center px-5 py-3 mx-auto">
                <h1 className='text-xl font-semibold text-secondary-foreground gap-2'>
                    Amazon
                    <span className='font-bold text-primary'>
                        Food
                    </span>
                </h1>

                <Sheet>
                    <SheetTrigger asChild>
                        <Button size="icon" variant="secondary">
                            <MenuIcon />
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="overflow-hidden pb-5">
                        <SheetHeader className="justify-start text-start">
                            <SheetTitle className="text-secondary-foreground">Menu</SheetTitle>
                        </SheetHeader>

                        <div className="items-center flex justify-between mb-5">
                            <span>
                                Olá! faça o login.
                            </span>

                            <Button size="icon">
                                <LogInIcon />
                            </Button>
                        </div>

                        <Separator />

                        <div className="my-5 space-y-5 ">
                            <Link href="/" className="flex gap-2 items-center">
                                <ScrollText />
                                Meus Pedidos
                            </Link>

                            <Link href="/" className="flex gap-2 items-center">
                                <Heart />
                                Pratos favoritos
                            </Link>
                        </div>

                        <Separator />

                        <SheetFooter className="flex mt-5">
                            <Button className="w-full">
                                <CircleDollarSign />
                                Pedir a conta
                            </Button>
                        </SheetFooter>
                    </SheetContent>
                </Sheet>
            </div>
        </Card>
    )
}