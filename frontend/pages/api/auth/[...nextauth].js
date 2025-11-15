import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'EmailToken',
      credentials: {
        email: { label: 'Email', type: 'email' },
        token: { label: 'Token', type: 'text' }
      },
      async authorize(credentials) {
        // verify with backend
        const res = await fetch(process.env.BACKEND_URL + '/api/users/verify-token/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: credentials.email, token: credentials.token })
        });
        if (res.ok) {
          const user = await res.json();
          return { id: user.id, email: user.email };
        }
        return null;
      }
    })
  ],
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
  pages: { signIn: '/auth/signin' }
});
