/* Route Handler

    Route Handler in Next.js allow us to create backend API endpoint inside
    app directory using route.ts file.
    
    They handle HTTP request & response using Web Request & Response API's.
    Next.js also provides extended versions, NextRequest and NextResponse, 
    which offer additional Next.js-specific functionality.

    app/
    └── api/
        └── products/
            ├── route.ts
            └── [id]/
                └── route.ts

    /api/products
    /api/products/101
*/

//      /api/products/route.ts
export async function GET() {
    return Response.json({
        message: "User fetched successfully"
    },{status: 200});
}

export async function POST(request: Request) {
    const body = await request.json();
    return Response.json({
        data: body
    },{status: 201})
}

//      /api/products/[id]/route.ts
import { NextRequest } from "next/server";
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const body = await request.json();
  

  return Response.json({
    message: `product with Id: ${id}`,
    data: {
        name: body.name,
        brand: body.brand
    }
  }, {status: 200});
}


// to return plain text
export async function GET() {
  return new Response("Hello World", {
    status: 200,
    headers: {
      "Content-Type": "text/plain"
    }
  });
}

// return custom headers
export async function GET(): Promise<Response> {
  return Response.json(
    {
      message: "Success"
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store"
      }
    }
  );
}

// -------------------------------------------------

/*
   
     // standard we Request api

     request.url                Request URL
     request.method             HTTP method
     request.headers            Request headers
     request.headers.get("")    access val
     request.json()             Parse JSON body
     request.text()             Read text body
     request.formData()         Read form data
     request.signal             Request cancellation signal

    
     // additional properties with NextRequest

     request.nextUrl            Next.js URL object with additional URL information
     request.cookies            Read request cookies conveniently

*/

// requset specific url   used for query string.
export async function GET(
  request: Request
): Promise<Response> {

  const url = new URL(request.url);

  const category = url.searchParams.get("category");

  const authorization = request.headers.get("authorization");

  return Response.json({
    category,
    authorization
  });
}

// NextRequest url
import { NextRequest } from "next/server";

export async function GET(
  request: NextRequest
): Promise<Response> {

  const category = request.nextUrl.searchParams.get("category");

  const token = request.cookies.get("token");

  return Response.json({
    category,
    token: token?.value
  });
}

// 

    request.cookies.get("token");
    request.cookies.has("token");
    request.cookies.getAll();
    


/*
    Response.json()

    // additional methods on web Response api
    
    NextResponse.json()              Return JSON response
    NextResponse.redirect()          Redirect to another URL
    NextResponse.rewrite()           Rewrite request destination
    NextResponse.next()              Continue request processing in Proxy

    response.cookies.set()           Set a cookie
    response.cookies.delete()        Delete a cookie

*/

// NextResponse
import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    {
      message: "Success"
    },
    {
      status: 200
    }
  );
}


// NextResponse.redirect().   -    redirect user to another route
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest
): Promise<NextResponse> {

  const token = request.cookies.get("token");

  if (!token) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.json({
    message: "Welcome"
  });
}


// NextResponse.rewrite().     -  internally redirect to another route, without changing in url
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  return NextResponse.rewrite(
    new URL("/dashboard", request.url)
  );
} 
/*
      The user requests /profile, 
      but Next.js serves the content of /dashboard
      while keeping /profile in the address bar.
*/



// NexyResponse.next().      -    used in proxy.ts file, tells next.js continue processing request
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  return NextResponse.next();
}


// setting cookies
import { NextResponse } from "next/server";

export async function POST(): Promise<NextResponse> {

  const response = NextResponse.json({
    message: "Login successful"
  });

  response.cookies.set("token", "example-token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 3600
  });

  return response;
}


// delete cookies
const response = NextResponse.json({
  message: "Logged out"
});

response.cookies.delete("token");

return response;


//-------------------------------------------------

// error handling


// src/lib/api-error.ts

// custom error class
export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}


// centralize error
// src/lib/handle-api-error.ts
import { ApiError } from "@/lib/api-error";

export function handleApiError(error: unknown): Response {
  if (error instanceof ApiError) {
    return Response.json(
      {
        success: false,
        message: error.message
      },
      {
        status: error.statusCode
      }
    );
  }

  console.error("Unexpected API error:", error);

  return Response.json(
    {
      success: false,
      message: "Internal server error"
    },
    {
      status: 500
    }
  );
}


// server function
import "server-only";
import User from "@/models/User";
import { connectDB } from "@/lib/db";
import { ApiError } from "@/lib/api-error";

export async function getUserById(id: string) {
  await connectDB();

  const user = await User.findById(id).lean();

  if (!user) {
    throw new ApiError("User not found", 404);
  }

  return user;
}


// route handler
import { getUserById } from "@/lib/services/user.service";
import { handleApiError } from "@/lib/handle-api-error";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
): Promise<Response> {
  try {
    const { id } = await params;
    const user = await getUserById(id);

    return Response.json({
      success: true,
      user,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

//-----------------------------------------------------------------

// server component error handler

import { getUserById } from "@/lib/services/user.service";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function UserPage({ params }: Props) {

  const { id } = await params;

  const user = await getUserById(id);

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
/*
      If getUserById() throws an error,
      Next.js propagates the rendering error to the nearest applicable error.tsx boundary.
*/



//  requested resources not found on source,  call notFound() 
import { notFound } from "next/navigation";
import { getUserById } from "@/lib/services/user.service";
import { ApiError } from "@/lib/api-error";

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let user;

  try {
    user = await getUserById(id);
  } catch (error: unknown) {
    if (error instanceof ApiError && error.statusCode === 404) {
      notFound();   // will reach to not-found.tsx
    }

    throw error;  // if db  connection error. will reach to errr.tsx
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}

// src/app/users/[id]/not-found.tsx
export default function NotFound() {
  return (
    <div>
      <h1>User not found</h1>
      <p>The requested user does not exist.</p>
    </div>
  );
}

/*

   Expected missing resource in RSC → notFound().
   Unexpected database/server error → rethrow and let error.tsx handle it.
   Route Handler → catch and return HTTP 404 JSON response.

*/