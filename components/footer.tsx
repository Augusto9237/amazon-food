import { House, ScrollText, ShoppingCart } from "lucide-react";
import { ActiveLink } from "./active-links";
import { Card } from "./ui/card";

export function Footer() {
    return (
        <Card className="rounded-none fixed bottom-0 left-0 right-0 px-5">
            <div className="flex justify-between w-full max-w-screen-lg mx-auto">
                <ActiveLink href="/">
                    <House size={20} />
                </ActiveLink>

                <ActiveLink href="/cart">
                    <ShoppingCart size={20} />
                </ActiveLink>

                <ActiveLink href="/orders">
                    <ScrollText size={20} />
                </ActiveLink>
            </div>
        </Card>
    );
}