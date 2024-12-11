export function Container({ children, }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <main className="w-full max-w-[1184px] mx-auto mini-h-screen overflow-x-hidden">
            {children}
        </main>
    );
}