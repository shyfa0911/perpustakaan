import { getUserByEmail } from "../../../../lib/Action";
import { compare } from "bcryptjs";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  pages: {
    signIn: "/login",
  },

  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {},

      async authorize(credentials) {
        const email = credentials.email;
        const password = credentials.password;

        // Ambil user dari database
        const user = await getUserByEmail(email);
        if (!user) return null;

        // Cek password
        const isValid = await compare(password, user.password);
        if (!isValid) return null;

        // Return user ke JWT
        return {
          id: user.id_user,
          name: user.username,
          email: user.email,
          role: user.role_user,
        };
      },
    }),
  ],

  callbacks: {
    // Simpan role ke JWT
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },

    // Kirim role ke session client
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },

    // FIX Redirect supaya tidak error "Invalid URL"
    async redirect({ baseUrl, token }) {
      if (!token?.role) {
        return `${baseUrl}/login`;
      }

      switch (token.role) {
        case "Siswa":
          return `${baseUrl}/user`;
        case "Petugas":
          return `${baseUrl}/petugas`;
        case "Admin":
          return `${baseUrl}/admin`;
        default:
          return `${baseUrl}/login`;
      }
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
