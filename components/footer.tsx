import { House, ScrollText, ShoppingCart } from "lucide-react";
import { ActiveLink } from "./active-links";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export function Footer() {
    return (
        <Card className="rounded-none fixed bottom-0 left-0 right-0 px-5 flex justify-between">
            <ActiveLink href="/">
                <House size={20} />
            </ActiveLink>

            <ActiveLink href="/cart">
                <ShoppingCart size={20} />
            </ActiveLink>

            <ActiveLink href="/orders">
                <ScrollText size={20} />
            </ActiveLink>
        </Card>
    );
}