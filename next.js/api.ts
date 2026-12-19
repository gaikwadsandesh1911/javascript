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
export async function PATCH(
  request: Request,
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

// -------------------------------------------------