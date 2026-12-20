import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password
            })
          });

          if (res.ok) {
            const user = await res.json();
            return {
              id: user.id,
              name: user.name || user.email.split("@")[0],
              email: user.email,
              role: user.role,
              accessToken: user.accessToken,
            };
          }
        } catch (error) {
          console.error("Authorize credentials error:", error);
        }
        return null;
      }
    })
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "credentials") return true;
      if (!user.email) return false;

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/oauth`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: user.email,
            name: user.name,
            image: user.image,
          }),
        });
        
        if (res.ok) {
          return true;
        }
      } catch (error) {
        console.error("SignIn error:", error);
      }
      // Deny access if backend fails
      return false;
    },
    async jwt({ token, user, trigger }) {
      if (user) {
        const u = user as any;
        if (u.role) {
           token.role = u.role;
           token.accessToken = u.accessToken;
        } else {
          // Fetch the provisioned OAuth user/role from the backend.
          try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/oauth`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email: user.email, name: user.name, image: user.image }),
            });
            if (res.ok) {
              const dbUser = await res.json();
              token.role = dbUser.role;
              token.id = dbUser.id;
            }
          } catch (error) {
            console.error("JWT fetch role error:", error);
            token.role = "pending";
          }
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.id;
        (session.user as any).accessToken = token.accessToken;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
