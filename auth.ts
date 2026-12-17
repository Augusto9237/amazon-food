import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { cookies } from "next/headers";
import { compareSync, hashSync } from "bcrypt-ts";
import { FirestoreAdapter } from "@auth/firebase-adapter";
import authConfig from "./auth.config";
import { getFirebaseAdmin } from "./lib/firebase/firabaseAdmin";
import { getUserByEmail } from "./lib/firebase/firestore-admin";

const credentialsProvider = Credentials({
  credentials: {
    email: {},
    password: {},
  },
  async authorize(credentials) {
    const email = credentials.email as string;
    const password = credentials.password as string;

    if (!email || !password) return null;

    const users = await getUserByEmail(email);
    if (users.length === 0) return null;

    const user = users[0];
    const matches = compareSync(password, user.password ?? "");

    if (!matches) {
      throw new Error("User not found.");
    }

    (await cookies()).set({
      name: "role_token",
      value: hashSync(user.role),
      httpOnly: true,
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  },
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [...authConfig.providers, credentialsProvider],
  adapter: FirestoreAdapter(getFirebaseAdmin()?.firestore()),
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
});
