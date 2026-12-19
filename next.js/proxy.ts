/*  proxy.ts

    -   proxy is a server-side function in Next.js, written in proxy.ts file.
    
    -   It executes before a request is completed.
        which allows us to inspect incoming requests and 
        perform actions such as authentication checks, redirects, URL rewrites, and 
        request modifications.

    -   proxy function returns  NextResponse.next()
        means continue to requested route.

    -   in proxy.ts file we have config object with matcher propery as an array,
        where we specify which route should execute proxy function

*/

import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {

  const token = request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(
      new URL("/", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/chat/:path*", "/admin/:path*"],
};

//  proxy function will be executed for:
//  /chat and /admin route and their nested route.
