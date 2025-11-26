import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {},

  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname;

        // Tidak login → tolak
        if (!token) return false;

        // Role admin
        if (pathname.startsWith("/admin")) {
          return token.role === "Admin";
        }

        // Role petugas
        if (pathname.startsWith("/petugas")) {
          return token.role === "Petugas";
        }

        // Role siswa (user)
        if (pathname.startsWith("/user")) {
          return token.role === "Siswa";
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/petugas/:path*", "/user/:path*"],
};
