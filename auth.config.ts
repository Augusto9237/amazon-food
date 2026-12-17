import type { NextAuthConfig } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

// Keep this configuration Edge-compatible. Server-only providers and database
// access are configured in auth.ts.
declare module "next-auth" {
  interface User {
    role?: string;
  }
}

export default {
  providers: [
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role as string;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id as string;
      session.user.role = token.role as string;
      return session;
    },
    authorized: async ({ auth }) => !!auth,
  },
  pages: {
    signIn: "/login",
  },
} satisfies NextAuthConfig;
