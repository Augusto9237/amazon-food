import { NextRequest, NextResponse } from "next/server"
import authConfig from "./auth.config"
import NextAuth from "next-auth"

const { auth } = NextAuth(authConfig)
export default auth(async function middleware(req: NextRequest) {
    // Exemplo de verificação de autenticação, pode ser via cookies, token, etc.
    const token = req.cookies.get('authjs.session-token'); // Supondo que o token de autenticação esteja nos cookies

    // Se o token não existir ou for inválido, redireciona para a página de login
    if (!token) {
        return NextResponse.redirect(new URL('/login', req.url));
    }

    // Se estiver autenticado, permite continuar
    return NextResponse.next();
})

export const config = {
    matcher: ['/admin/:path*'],
};