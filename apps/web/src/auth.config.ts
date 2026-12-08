import type { NextAuthConfig } from 'next-auth';

/**
 * Edge-safe Auth.js config (no Prisma / DB). Used by middleware only.
 * Full sign-in and JWT DB sync live in `auth.ts`.
 */
export const authConfig = {
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: [],
  callbacks: {
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId as string;
        session.user.role = token.role as 'CUSTOMER' | 'ADMIN';
        if (token.email) session.user.email = token.email as string;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;