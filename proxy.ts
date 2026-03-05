import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function proxy (request: NextRequest) {
    const token = request.cookies.get('token');
    const { pathname } = request.nextUrl;
    const planterUrl = request.nextUrl.pathname.startsWith("/planter")
    const managersUrl = request.nextUrl.pathname.startsWith("/managers")

    if( !token && (planterUrl || managersUrl) ) {
        return NextResponse.redirect(new URL('/login', request.url));
    }
    if ( token && (planterUrl || managersUrl) ) {
        try {
            const { payload } = await jwtVerify(token.value, secret);

            if ( payload.role === "planter" && !planterUrl ) {
                return NextResponse.redirect(new URL('/login', request.url));
            }
            if ( payload.role === "manager" && !managersUrl ) {
                return NextResponse.redirect(new URL('/login', request.url));
            }

        } catch ( error ) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

}

export const config = {
    matcher: [
        '/planter/:path*',
        '/managers/:path*'
    ]
};