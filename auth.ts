import NextAuth from "next-auth"
import { FirestoreAdapter } from "@auth/firebase-adapter"
import authConfig from "./auth.config"
import { app } from "./lib/firebase/config"

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: FirestoreAdapter(app),
    session: { strategy: "jwt" },
    ...authConfig,
})
