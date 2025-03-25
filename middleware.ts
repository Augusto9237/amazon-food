import { NextResponse } from "next/server";
import authConfig from "./auth.config";
import NextAuth from "next-auth";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
    const auth = req.auth?.user;
    const pathname = req.nextUrl.pathname; // Obtém '/admin/orders'
    const lastSegment = pathname.substring(pathname.lastIndexOf('/'));
    console.log('test', lastSegment);

    if (!auth || !auth.role) {
        // Se não houver autenticação ou papel, redireciona para login
        return NextResponse.redirect(
            new URL(
         `${process.env.HOST_URL}/login`, req.url)
        );
    }

    // // Utiliza switch para verificar o papel do usuário
    // switch (auth.role) {
    //     case 'attendant':
    //         return NextResponse.rewrite(
    //             new URL(
    //                 `${process.env.HOST_URL}/attendant${lastSegment}`, req.url)
    //         );
    //     case 'admin':
    //         return NextResponse.rewrite(
    //             new URL(
    //                 `${process.env.HOST_URL}/admin${lastSegment}`, req.url)
    //         );
    //     default:
    //         return NextResponse.rewrite(
    //             new URL(
    //                 `${process.env.HOST_URL}/login`, req.url)
    //         );
    // }
});

export const config = {
    matcher: ['/admin/:path*', '/attendant/:path*'], // Inclui paths para ambos papéis
};
