import NextAuth from "next-auth"
import { FirestoreAdapter} from "@auth/firebase-adapter"
import authConfig from "./auth.config";
import { getFirebaseAdmin } from "./lib/firebase/firabaseAdmin";


export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: FirestoreAdapter(getFirebaseAdmin()?.firestore()),
    secret: process.env.AUTH_SECRET,
    session: { strategy: "jwt" },
    ...authConfig,
})
