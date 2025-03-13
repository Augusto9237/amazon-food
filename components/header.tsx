"use client"
import { Card } from "./ui/card";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import {
    signInWithGoogle,
    signOut,
} from "@/lib/firebase/auth";

import { Button } from "./ui/button";
import { CircleDollarSign, Heart, House, LogInIcon, LogOutIcon, MenuIcon, ScrollText, User2 } from "lucide-react";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { useContext, useEffect, } from "react";
import { Avatar } from "@radix-ui/react-avatar";
import { AvatarFallback, AvatarImage } from "./ui/avatar";
import { ContextCostumer } from "@/providers/context-customers";
import { toast } from "@/hooks/use-toast";
import { useUserSession } from "@/hooks/use-session";
import { User } from "firebase/auth";
import { signIn } from "next-auth/react";


interface HeaderProps {
    initialUser: User | null
}

export function Header({ initialUser }: HeaderProps) {
    const { toastNotifications, tableData } = useContext(ContextCostumer);
    const user = useUserSession(initialUser);

    useEffect(() => {
        if (toastNotifications.title !== '') {
            toast({
                title: toastNotifications.title,
                description: toastNotifications.description,
                variant: toastNotifications.variant,
            })
        }
    }, [toastNotifications])

    return (
        <Card className='fixed z-10 top-0 left-0 right-0 backdrop-blur-md bg-background/50 rounded-none border-none'>
            <div className="flex justify-between w-full  max-w-[1184px] items-center px-5 py-3 mx-auto">
                <Link href={`/${tableData?.id}`}>
                    <h1 className='text-xl font-semibold text-secondary-foreground gap-2'>
                        Amazon
                        <span className='font-bold text-primary'>
                            Food
                        </span>
                    </h1>
                </Link>

                <Sheet>
                    <SheetTrigger asChild>
                        <Button size="icon" variant="secondary">
                            <MenuIcon />
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="overflow-hidden pb-5 h-full max-h-screen">
                        <SheetHeader className="justify-start text-start">
                            <SheetTitle className="text-secondary-foreground">Menu</SheetTitle>
                        </SheetHeader>

                        {user && (
                            <div className="items-center flex gap-3 my-5">
                                <Avatar>
                                    <AvatarFallback>
                                        <User2 size={48} />
                                    </AvatarFallback>

                                    {user.photoURL && <AvatarImage className="overflow-hidden rounded-full border border-primary h-12 w-12 min-w-12" src={user.photoURL!} />}
                                </Avatar>

                                <span className="font-semibold text-secondary-foreground">
                                    {user.displayName}
                                    <p className="text-sm max-sm:text-xs font-normal text-foreground">{user.email}</p>
                                </span>
                            </div>
                        )}

                        {!user && (
                            <div className="items-center flex justify-between my-5">
                                <span>
                                    Olá! faça o login.
                                </span>

                                <Button size="icon" onClick={async () => await signIn("google")}>
                                    <LogInIcon />
                                </Button>
                            </div>
                        )}

                        <Separator />

                        <div className="my-5 space-y-5 text-secondary-foreground">
                            <Link href={`/${tableData?.id}`} className="flex gap-2 items-center">
                                <House />
                                Ínicio
                            </Link>

                            <Link href={`/${tableData?.id}/orders`} className="flex gap-2 items-center">
                                <ScrollText />
                                Meus Pedidos
                            </Link>

                            <Link href={`/${tableData?.id}/favorites`} className="flex gap-2 items-center">
                                <Heart />
                                Pratos Favoritos
                            </Link>
                        </div>

                        <Separator />
                        <div className="flex flex-col mt-5 gap-5">
                            <span className="text-secondary-foreground">
                                Mesa: {tableData?.number}
                            </span>
                            <span className="text-secondary-foreground">
                                Atendente: {tableData?.attendant}
                            </span>
                        </div>

                        <Button className="w-full mt-5">
                            <CircleDollarSign />
                            Pedir a Conta
                        </Button>
                        <Button variant="secondary" className="absolute left-5 bottom-5 right-5" onClick={signOut}>
                            <LogOutIcon />
                            Sair
                        </Button>
                    </SheetContent>
                </Sheet>
            </div>
        </Card>
    )
}