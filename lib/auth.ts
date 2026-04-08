import NextAuth from 'next-auth';
import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import FacebookProvider from 'next-auth/providers/facebook';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'google-client-id-placeholder',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'google-client-secret-placeholder',
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID || 'facebook-client-id-placeholder',
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET || 'facebook-client-secret-placeholder',
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        role: { label: 'Role', type: 'text' },
      },
      async authorize(credentials) {
        if (!credentials) return null;
        if (credentials.email === 'consumer@demo.com' && credentials.password === 'demo123') {
          return {
            id: 'user-demo',
            name: 'Alex Johnson',
            email: 'consumer@demo.com',
            image: '',
            role: 'consumer',
          };
        }
        if (credentials.email === 'restaurant@demo.com' && credentials.password === 'demo123') {
          return {
            id: 'rest-user-demo',
            name: 'Casa Botanica Manager',
            email: 'restaurant@demo.com',
            image: '',
            role: 'restaurant',
            restaurantId: 'rest-001',
          };
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role || 'consumer';
        token.restaurantId = (user as any).restaurantId || null;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role || 'consumer';
        (session.user as any).restaurantId = token.restaurantId || null;
        (session.user as any).id = token.sub;
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET || 'maiz-super-secret-key-2024',
};

export default NextAuth(authOptions);
