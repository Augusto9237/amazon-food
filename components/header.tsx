"use client"
import { LogInIcon, LogOutIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { usePathname } from 'next/navigation'

export function Header() {
    const path = usePathname()

    if (path !== '/') return null

    return (
        <Card className='fixed z-10 top-0 left-0 right-0 backdrop-blur-md bg-background/50 rounded-none border-none'>
            <div className="flex justify-between w-full max-w-screen-lg items-center px-5 py-3 mx-auto">
                <h1 className='text-lg font-medium text-textColor-100 gap-2'>
                    Amazon
                    <span className='font-bold text-primary'>
                        Food
                        {/* {data?.user?.name} */}
                    </span>
                </h1>

                <Button size="icon" variant="secondary" className="text-primary">
                    <LogInIcon />
                </Button>
                {/* 
            {status === 'unauthenticated' && (
                <Link href="/login">
                    <Button size="icon" variant="secondary" className="text-primary">
                        <RiLoginBoxFill size={18} />
                    </Button>
                </Link>
            )}

            {status === 'authenticated' && (
                <Link href={`/${table}/orders`} className='relative bg-background w-10 h-10 rounded-xl flex justify-center items-center text-primary'>
                    {orders.length > 0 && (
                        <div className="absolute -top-1 -right-1 bg-red-500 text-sm text-textColor-50 h-4 w-4 rounded-full flex items-center justify-center">
                            {orders.length}
                        </div>
                    )}
                    <RiFileList3Line size={18} />
                </Link>
            )} */}
            </div>
        </Card>
    )
}