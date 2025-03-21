import NextAuth from "next-auth"
import { FirestoreAdapter, initFirestore } from "@auth/firebase-adapter"
import authConfig from "./auth.config";
import { cert } from "firebase-admin/app";

export const firestore = initFirestore({
    credential: cert({
        projectId: process.env.AUTH_FIREBASE_PROJECT_ID!,
        clientEmail: process.env.AUTH_FIREBASE_CLIENT_EMAIL!,
        privateKey: process.env.AUTH_FIREBASE_PRIVATE_KEY!.replace(/\\n/g, "\n"),
    }),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: FirestoreAdapter(firestore),
    secret: process.env.AUTH_SECRET,
    session: { strategy: "jwt" },
    ...authConfig,
})
