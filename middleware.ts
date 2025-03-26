import { NextResponse } from "next/server";
import authConfig from "./auth.config";
import NextAuth from "next-auth";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
    const auth = req.auth?.user;

    if (!auth || !auth.role) {
        // Se não houver autenticação ou papel, redireciona para login
        return NextResponse.redirect(
            new URL(
                `/login`, req.url)
        );
    }
    return NextResponse.next();
});

export const config = {
    matcher: ['/admin/:path*', '/attendant/:path*'], // Inclui paths para ambos papéis
};
