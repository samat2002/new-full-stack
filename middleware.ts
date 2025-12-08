import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const protectedRoutes = ["/dashboard", "/setting", "/banner", "/display", "/display/:path*", "/my-income", "/service", "/users", "/"];
const publicRoutes = ["/login", "/register"];

async function verifyToken(token: string): Promise<boolean> {
    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
        await jwtVerify(token, secret);
        return true;
    } catch (err) {
        console.error("Token verification failed:", err);
        return false;
    }
}

export default async function middleware(req: NextRequest) {
    const path = req.nextUrl.pathname;

    const isProtectedRoute = protectedRoutes.some(route =>
        route === path || (route.includes(":path*") && path.startsWith(route.replace("/:path*", "")))
    );
    const isPublicRoute = publicRoutes.includes(path);

    const cookieValue = (await cookies()).get("token")?.value;
    const isAuthenticated = cookieValue ? await verifyToken(cookieValue) : false;

    if (isProtectedRoute && !isAuthenticated) {
        const redirectUrl = new URL("/login", req.nextUrl);
        redirectUrl.searchParams.set("redirect", req.nextUrl.pathname + req.nextUrl.search);
        return NextResponse.redirect(redirectUrl);
    }

    if (req.nextUrl.pathname === "/login" && isAuthenticated) {
        const res = NextResponse.next();
        res.cookies.set("token", "", {
            expires: new Date(0),
            path: "/",
        });
        return res;
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};