import type { NextAuthConfig } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

// Notice this is only an object, not a full Auth.js instance
export default {
     providers: [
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
} satisfies NextAuthConfig