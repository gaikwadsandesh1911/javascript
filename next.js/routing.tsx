/*  Routing (App router);


    - In next.js App Router, we use app directory to define application routes.
    - It uses file-based routing. which means:
      folder represents URL and spicial files define UI and behaviour of that route.

        - page.tsx              represent UI of route.
        - layout.tsx            defines shared UI for routes. It preserve state and does not render during navigations.
        - template.tsx          simillar to layout. It reset state and render during navigations.
        - loading.tsx           display fallback UI while route segment loading.
        - error.tsx             handles runtime errors in route segment using Error Boundry. must be client component.
        - global-error.tsx      handle error at root layout level and replaces root layout when rendered.
        - not-found.tsx         displays custom UI when resource or route not found. notFound()
        - default.tsx           provieds fallback UI for unmatched parallel route slot(@folder_name) during full page reload.
        - route.ts              define api endpoints using HTTP methods.

        - proxy.ts              handle request level logic like request interception, redirect, rewrite.

        - global.css            global appliction style.
        - favicon.ico           Applicatioin favicon.
        - icon.png              Application icon.

        - robots.ts	            Generates the robots.txt file for search engine crawling rules.
        - sitemap.ts	          Generates the sitemap for search engines.
        - manifest.ts	          Defines the web app manifest for PWA-related metadata.
        - opengraph-image.tsx	  Generates Open Graph images for social sharing.
      

      app/
      ├─ page.tsx
      ├─ about/
      │   └─ page.tsx

      urls:     /,  /about


      - not-found.tsx           →     can be define at root-level to handle 404 UI globally or 
                                      for perticular route segment as well.

        Even without a root level not-found.tsx, Next.js has a default not-found response. 
        You create not-found.tsx when you want a custom 404 UI.

      - Error in app/page.tsx   →     caught by app/error.tsx.
      - Error in app/error.tsx  →     caught by global-error.tsx.
      - Error in app/layout.tsx →     caught by global-error.tsx.

      - <Link>                  →     for client-side navigation

*/

// --------------------------------------

/* Nested route
    means route inside another route.

    app/
    └─ dashboard/
        ├─ page.tsx
        └─ settings/
            └─ page.tsx


    /dashboard
    /dashboard/settings

*/

// --------------------------------------


/* params and searchParams

  - params and searchParams both are available as a prop,
    in page.tsx file of Server Component,
    
  - params is used to access dynamic value from dynamic route.

  - searchParams is used to access query parameters from the URL.
    It is commonly used for filtering, sorting, pagination, searching.

  
  In client component we use:
    - useParams()           to access dynamic value
    - useSearchParams       to access and set query parameter

*/

/* 
    src/
    └── app/
          └── products/
              └── [category]/
                    └── page.tsx

    
    /products/electronics?page=1&limit=10&sort=price&order=asc

*/

type Props = {

  params: Promise<{
    category: string;
  }>;

  searchParams: Promise<{
    page?: string;
    limit?: string;
    sort?: string;
    order?: string;
  }>;
  
};

export default async function ProductsPage({
  params,
  searchParams,
}: Props) {

  // Dynamic route parameter
  const { category } = await params;

  // URL query parameters
  const { page} = await searchParams;

  // Pagination calculation
  

  return (
    <div>
      <h1>Category: {category}</h1>
      <p>Page: {page}</p>
    </div>
  );
}


// -------------------------------------------------


/* Dynamic route:

    - allow us to create one route that handles multiple URL values.
    - It is created using [] square bracket folder and 
      write parameter name inside it. 
           
    app/products/[id]/page.tsx

      app/
      └─ products/
          ├─ page.tsx
          └─ [id]/
              └─ page.tsx

      /products

      /products/1
      /products/2

*/


// app/products/[id]/page.tsx

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <h1>Product Page</h1>

      <Suspense fallback={<p>Loading..</p>}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}

// child component
import { Suspense } from "react";

async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h2>Product Details</h2>
      <p>Product ID: {id}</p>
      <p>Product Name: iPhone 17</p>
    </div>
  );
}

// -----------------------------------------

/* nested dynamic:

    - allow us to create multiple dynamic URL segment within nested route structure.

  app/products/[category]/[id]/page.tsx

app/
 └─ products/
      └─ [category]/
           ├─ page.tsx
           └─ [id]/
                └─ page.tsx


          [category]/page.tsx

            /products/electronics
            /products/books


          [category]/[id]/page.tsx

              /products/electronics/123
              /products/books/456

*/

import { Suspense } from "react";

type Props = {
  params: Promise<{
    category: string;
    id: string;
  }>;
};


export default function Page({ params }: Props) {
  return (
    <div>
      <h1>Products</h1>

      <Suspense fallback={<p>Loading ...</p>}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}


// child component
async function ProductDetails({ params }: Props) {

  const { category, id } = await params;

  return (
    <div>
      <h2>Product Details</h2>
      <p>Category: {category}</p>
      <p>Product ID: {id}</p>
    </div>
  );
}

// --------------------------


// to access dynamic values in client component we use useparams() hook
"use client";

import { useParams } from "next/navigation";

export default function ProductPage() {

  const { category, id } = useParams<{ category: string, id: string }>();

  return <h1>Product ID: {id}</h1>;
}


// -----------------------------------------------



/* Catch-all Route and Optional Catch-all Route.

  - When the number of dynamic URL segments is not fixed, 
    we use catch-all and optional catch-all route segments.

  - They capture the remaining URL segments and 
    return them as an array of strings.

  1. Catch-all Route ([...slug])

    - it is created by using single square brackets, 
      with three dots followed by the parameter name inside bracket.

    - It must matches one or more URL segments, but does not match the parent route.
      on parent url Next.js returns 404(Not Found) error.


  2. Optional Catch-all Route ([[...slug]])

    - it is created by using double square brackets, 
      with three dots followed by the parameter name inside brackets.

    - It matches zero or more URL segments, including the parent route.
    
    
    1.  Catch-all Route  ([...slug])

      Folder Structure

        app/
        └── docs/
            └── [...slug]/
                └── page.tsx

      Here, /docs is parent route.
        
      Requests handled:

        ✅ /docs/react
        ✅ /docs/react/hooks
        ✅ /docs/react/hooks/useState
        ❌ /docs


    
    2.  Optional Catch-all Route  ([[...slug]])

        Folder:

          app/
          └── docs/
              └── [[...slug]]/
                  └── page.tsx

        Requests handled:

          ✅ /docs
          ✅ /docs/react
          ✅ /docs/react/hooks

          - It handle parent route(/docs) as well.


*/ 

//  app/docs/[[...slug]]/page.tsx

type Props = {
  params: Promise<{ slug?: string[] }>;
};


export default async function Docs({ params }: Props) {
  return (
    <div>
      <h1>Capture segment.</h1>
      <Suspense>
        <Details params={params} />
      </Suspense>
    </div>
  );
}

// child component
import Link from "next/link";
import { Suspense } from "react";

async function Details({ params }: Props) {

  const { slug } = await params;

  //      /docs/hello
  if (slug?.length == 1) {
    return (
      <>
        <h1>Hello World!</h1>
        <Link href="/docs">docs</Link>
      </>
    );
  }

  //  parent route.   /docs
  return (
    <>
      <Link href="/docs/hello">docs/hello</Link>
    </>
  );
}


// -----------------------------------------------------------------------------------



/* error.tsx

    It is used to handle runtime errors in route segment and its children.
    It displays a fallback UI instead of crashing the entire application.

    "error.tsx must be a Client Component."

    Next.js inject error object and reset funtion automatically as a prop.

      1.  error object contain info about error.

      2.  when we call reset() function, it render route segment again.

      The primary purpose of reset() is to recover from temporary failures,
      such as temporary network error, temporary db not connected,
      It does not solve coding bugs.

      
    In Next.js App Router, 
    errors bubble up to the nearest error.tsx in the route hierarchy,

    for ex, If error in:

      - app/user/page.tsx 
          will be handled in user/error.tsx

      - app/user/[id]/page.tsx
          If there is no app/user/[id]/error.tsx file.
          then will be caught by app/user/error.tsx.

      - app/user/layout.tsx
          will be caught by app/error.tsx.

      - app/layout.tsx  
          will be caught in app/global-error.tsx
     
      
      app/
      ├── error.tsx
      ├── layout.tsx
      ├── global-error.tsx
      └── user/
          ├── layout.tsx
          ├── error.tsx
          └── [id]/
              └── page.tsx


*/

// runtime error example
export default async function ProductsPage() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
    // error.tsx will run
  }

  const products = await response.json();

  return (
    <div>
      <h1>Products</h1>

      {products.map((product: { id: number; name: string }) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}

// user/error.tsx
("use client");

import { useEffect } from "react";

type ErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("error.tsx =>", error);
  }, [error]);

  return (
    <div>
      <h2>Something went wrong</h2>

      {/* <p className="text-muted-foreground">Unable to load the user.</p> */}
      <p>{error?.message}</p>

      <button onClick={() => reset()}>Try Again</button>
    </div>
  );
}

// ----------------------

// app/global-error.tsx.  contains html and body tag, because it replace app/layout.tsx
("use client");

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <h2>Something went wrong</h2>
        <button onClick={() => reset()}>Retry</button>
      </body>
    </html>
  );
}

/*  Difference Between error.tsx and not-found.tsx

      error.tsx handles runtime  errors (e.g., database failure, API failure, coding bugs).

      not-found.tsx handles missing resources  and unmatched route segment
      via notFound().

*/

// ------------------------------------------------

/* private folder

  - private folders prefixed with an underscore. _folderName
  - private folder help us organize non-routing files, without being a part of url.

app/
├── page.tsx
├── _components/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── _lib/
│   └── db.ts
└── _utils/
    └── helpers.ts


*/

// -----------------------------------

/* route group

  - route group, wrapped folederName in parentheses. (folderName) 
  - route group help us organize routing files, without being a part of url.

    app/
    └── (auth)/
        ├── login/
        │   └── page.tsx
        └── register/
            └── page.tsx


      The (auth) folder does not appear in the URL.

      /login.

      /register.
      

*/

// -------------------------------

/* <Link> component

    for client side navigation <Link> component is used instead of <a>

*/

// to make active link style, we use usePathname() hook.

("use client");

import Link from "next/link";

import { usePathname } from "next/navigation";

const pathName = usePathname(); // detect url

<Link
  href="/dashboard"
  className={pathName == "/" ? "font-bold text-blue-500" : "text-gray-500"}
>
  dashboard
</Link>;

// ------------------------------------------------------

/*  layout.tsx

    - To define a shared UI, 
      The UI that is common across multiple pages. layout.tsx file is used.
    
    - Inside app directory [ app/layout.tsx ] we have layout.tsx file which is called Root Layout.
      Root Layout is mandatory and must contain <html> and <body> tags

    - we can create nested layout by adding layout.tsx file in route folders.
      nested layout do not have html and body tag
      such as inside dashboard folder we have layout.tsx

    - Next.js automatically inject children prop in layout.tsx,
      which represents pages or other nested layout.

    - layout preserve state and remain mounted during navigation between routes, that share the layout.
    

app/
├── layout.tsx              // root layout.
└── dashboard/
    ├── layout.tsx          // nested layout.
    ├── profile/page.tsx
    └── settings/page.tsx

*/

//    app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>Website Header</header>
        {children}
      </body>
    </html>
  );
}

//    app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <aside>Sidebar</aside>
      {children}
    </div>
  );
}

/*  layout.tsx vs template.tsx

   layout.tsx	                        template.tsx

Persists across navigation	      Re-mounts on every navigation

Preserves state	                  Resets state

Better performance	              Useful when you need fresh state


*/

// app/dashboard/template.tsx

// by default template.tsx  is also server component, to use client side feature make it client component.

("use client");

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {children}
    </motion.div>
  );
}


/*  If we have both  layout.tsx and template.tsx
    then the rending order will be,

    <Layout>
      <Template>
        <ProfilePage />
      </Template>
    </Layout>


    // most useCase of template.jsx is 

      1. if we want to show animation on route change
      2. if we dont want to persist state when route  change

*/

/*  Multiple root layout

    - It allow us to create separate root layout for each section of an application.
      They are useful when different sections of an application have completely different UI structures.

    - to create multiple root layout we use Route Group (folderName) and 
      remove main [ app/layout.tsx ] file.

    - Each root layout has its own <html> and <body> tags and 
      does not share a common root layout with the others.


app/
│
├── (website)/
│   ├── layout.tsx       // Root Layout 1
│   ├── page.tsx         // URL: /
│   │
│   ├── about/
│   │   └── page.tsx     // URL: /about
│   │
│   └── contact/
│       └── page.tsx     // URL: /contact
│
│
└── (admin)/
    ├── layout.tsx       // Root Layout 2
    └── admin/
        ├── page.tsx     // URL: /admin
        │
        └── users/
            └── page.tsx // URL: /admin/users


  Navigating between different root layouts causes a full page load.

*/

// -----------------------------------------------

/* Parallel Routes

  - Parallel Routes allow us to render multiple pages simultaneously within the same layout.

  - We use the @folderName convention to create parallel route slots.
    and @folderName is not inclueded int the URL

  - each slot can have its own page.tsx, loading, error, not-found, layout and
    default.tsx file
  
  - Next.js automatically injects each slot as a prop in layout.tsx file.

*/

// ---------------------------------------------------------------------

/* Intercepting Routes

    Intercepting Routes allow you to display a route inside the current page layout 
    without navigating to its full-page view. 

   They are commonly used with Parallel Routes to implement modals, 
   such as photo previews, product details, or login dialogs. 

   When the user navigates through the application, the content can appear in a modal, 
   while direct navigation or refreshing the URL displays the full page.”

  Next.js uses special folder names to determine which route to intercept.

    (.) Intercept a route at the same level
    (..) Intercept a route one level above
    (..)(..) Intercept a route two levels above
    (...) Intercept a route from the root app directory


app/
├── layout.tsx
├── photos/
│   ├── page.tsx
│   ├── [id]/
│   │   └── page.tsx
│   └── @modal/
│       ├── default.tsx
│       └── (.)[id]/
│           └── page.tsx


The @modal folder is a Parallel Route slot, while (.)[id] is an Intercepting Route.

File                             Purpose

photos/page.tsx                  Displays the photo gallery
photos/[id]/page.tsx             Displays a photo as a full page
photos/@modal/default.tsx        Provides a fallback when the modal slot has no matching content
photos/@modal/(.)[id]/page.tsx   Intercepts the photo route and displays it in a modal

*/