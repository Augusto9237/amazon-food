export function Container({ children, }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <main className="w-full max-w-screen-lg mx-auto mini-h-screen overflow-x-hidden md:pb-[74px]">
            {children}
        </main>
    );
}