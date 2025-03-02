import type { NextAuthConfig} from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { cookies } from "next/headers"
import Credentials from "next-auth/providers/credentials"
import { getUserByEmail } from "./lib/firebase/firestore"
import { compareSync, hashSync } from "bcrypt-ts"

// Notice this is only an object, not a full Auth.js instance
declare module "next-auth" {
    interface User {
        role?: string;
    }
}

export default {
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {}
            },
            async authorize(credentials) {
                const email = credentials.email as string
                const password = credentials.password as string

                if (!email || !password) {
                    return null
                }

                const user = await getUserByEmail(email)

                if (user.length === 0) {
                    return null
                }

                const matches = compareSync(password, user[0].password ?? '')


                if (!matches) {
                    throw new Error("User not found.")
                }

                (await cookies()).set({ name: "role_token", value: hashSync(user[0].role), httpOnly: true })
                return {
                    id: user[0].id, name: user[0].name, email: user[0].email, role: user[0].role
                }
            }
        }),
        GoogleProvider({
            clientId: process.env.NEXT_PUBLIC_FIREBASE_CLIENT_ID2,
            clientSecret: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {

            if (user) {
                token.id = user.id
                token.role = user.role as string
            }
            return token
        },
        async session({ session, token }) {
            session.user.id = token.id as string
            session.user.role = token.role as string 
            return session
        },
    },
    pages: {
        signIn: "/login",
    },
} satisfies NextAuthConfig