import { ProviderPdv } from "@/providers/provider-pdv";

export default async function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <ProviderPdv>
            {children}
        </ProviderPdv>
    );
}