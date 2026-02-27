import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy (request: NextRequest) {
    const token = request.cookies.get('token');
    const planterUrl = request.nextUrl.pathname.startsWith("/planter")
    const managersUrl = request.nextUrl.pathname.startsWith("/managers")

    if( !token && (planterUrl || managersUrl) ) {
        return NextResponse.redirect(new URL('/login', request.url));
    }
}

export const config = {
    matcher: [
        '/planter/:path*',
        '/managers/:path*'
    ]
};