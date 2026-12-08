import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import type { NextAuthConfig } from 'next-auth';
import { isAdminEmail } from '@/lib/adminAllowlist';
import * as userService from '@karinama/api/services/userService';

function buildProviders() {
  const providers: NextAuthConfig['providers'] = [];

  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    providers.push(
      Google({
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      }),
    );
  }

  const devEmail = process.env.ADMIN_DEV_EMAIL?.trim().toLowerCase();
  const devPassword = process.env.ADMIN_DEV_PASSWORD;
  if (process.env.NODE_ENV === 'development' && devEmail && devPassword) {
    providers.push(
      Credentials({
        id: 'dev-credentials',
        name: 'Development',
        credentials: {
          email: { label: 'Email', type: 'email' },
          password: { label: 'Password', type: 'password' },
        },
        async authorize(credentials) {
          const email = String(credentials?.email ?? '')
            .trim()
            .toLowerCase();
          const password = String(credentials?.password ?? '');
          if (!email || !password) return null;
          if (email !== devEmail || password !== devPassword) return null;
          if (!isAdminEmail(email)) return null;
          const dbUser = await userService.upsertFromOAuth({ email, name: 'Studio Admin' });
          return {
            id: dbUser.id,
            email: dbUser.email,
            name: dbUser.name ?? 'Studio Admin',
          };
        },
      }),
    );
  }

  return providers;
}

export const authConfig = {
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: buildProviders(),
  callbacks: {
    signIn({ user, account }) {
      if (account?.provider === 'dev-credentials') {
        return isAdminEmail(user.email);
      }
      return !!user.email;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await userService.upsertFromOAuth({
          email: user.email,
          name: user.name,
          image: user.image,
        });
        token.sub = dbUser.id;
        token.userId = dbUser.id;
        token.role = dbUser.role;
        token.email = dbUser.email;
      }
      return token;
    },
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

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);