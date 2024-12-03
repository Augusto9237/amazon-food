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

import {
    signInWithGoogle,
    signOut,
    onAuthStateChanged
} from "@/lib/firebase/auth";

import { Button } from "./ui/button";
import { CircleDollarSign, Heart, LogInIcon, MenuIcon, ScrollText } from "lucide-react";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { SetStateAction, useEffect, useState } from "react";

import { firebaseConfig } from "@/lib/firebase/config";
import { useRouter } from "next/navigation";
import { User } from "firebase/auth";

interface HeaderProps {
    initialUser: User | null
}

function useUserSession(initialUser: HeaderProps['initialUser']) {
    // The initialUser comes from the server via a server component
    const [user, setUser] = useState(initialUser);
    const router = useRouter();

    // Register the service worker that sends auth state back to server
    // The service worker is built with npm run build-service-worker
    useEffect(() => {
        if ("serviceWorker" in navigator) {
            const serializedFirebaseConfig = encodeURIComponent(JSON.stringify(firebaseConfig));
            console.log(serializedFirebaseConfig)
            const serviceWorkerUrl = `/auth-service-worker.js?firebaseConfig=${serializedFirebaseConfig}`

            navigator.serviceWorker
                .register(serviceWorkerUrl)
                .then((registration) => console.log("scope is: ", registration.scope));
        }
    }, []);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged((authUser: SetStateAction<User | null>) => {
            setUser(authUser)
        })

        return () => unsubscribe()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        onAuthStateChanged((authUser: { email: string | null | undefined; }) => {
            if (user === undefined) return

            // refresh when user changed to ease testing
            if (user?.email !== authUser?.email) {
                router.refresh()
            }
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user])

    return user;
}


export function Header({ initialUser }: HeaderProps) {
    const user = useUserSession(initialUser);
    const path = usePathname()

    if (path === '/product') return null;

    // const handleSignOut = event => {
    //     event.preventDefault();
    //     signOut();
    // };

    // const handleSignIn = event => {
    //     event.preventDefault();
    //     signInWithGoogle();
    // };

    return (
        <Card className='fixed z-10 top-0 left-0 right-0 backdrop-blur-md bg-background/50 rounded-none border-none'>
            <div className="flex justify-between w-full max-w-screen-lg items-center px-5 py-3 mx-auto">
                <h1 className='text-xl font-semibold text-secondary-foreground gap-2'>
                    Amazon
                    <span className='font-bold text-primary'>
                        Food
                    </span>
                    {user?.displayName}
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

                            <Button size="icon" onClick={signInWithGoogle}>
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