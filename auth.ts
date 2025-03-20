import NextAuth from "next-auth"
import { FirestoreAdapter } from "@auth/firebase-adapter"
import authConfig from "./auth.config";
import { app } from "./lib/firebase/config";
import { getFirestore } from "firebase-admin/firestore";

const firestoreDb = getFirestore(app) 

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: FirestoreAdapter(firestoreDb),
    session: { strategy: "jwt" },
    ...authConfig,
})
