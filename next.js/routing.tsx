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
// --------------------------

// to access both dynamic value in .. [id]/page.tsx
type Props = {
  params: Promise<{
    category: string;
    id: string
  }>;
};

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

    - it is created by using single square brackets, with three dots followed by the parameter name inside bracket.

    - It matches one or more URL segments, but does not match the parent route.
      on parent url Next.js returns 404(Not Found) error.


  2. Optional Catch-all Route ([[...slug]])

    - it is created by using double square brackets, with three dots followed by the parameter name inside brackets.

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

import Link from "next/link";
import { Suspense } from "react";

type Props = {
  params: Promise<{ slug?: string[] }>;
};

// child component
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

// -----------------------------------------------------------------------------------


/*  params and searchParams

  params and searchParams 
  are two different ways of accessing URL data, in RSC.

  params and searchParams are special props automatically injected by Next.js  
 
  params contains values extracted from dynamic route segments 
  (e.g. /users/123 → { id: "123" }).

  searchParams contains values from the URL query string 
  (e.g. ?page=2 → { page: "2" }).

  these props are asynchronous and need to be awaited.

*/

//    /products/001

// params
type Prop = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetails({ params }: Prop) {
  const { id } = await params;

  return <div>{id}</div>;
}

// -------------------------------

//  produts?sort=price&page=2

// searchParams
type SearchParamsProp = {
  searchParams: Promise<{
    sort?: string;
    page?: string;
  }>;
};

async function Products({ searchParams }: SearchParamsProp) {
  const { sort, page } = await searchParams;
  return (
    <div>
      Products
      <p>
        sort: {sort}, page: {page}
      </p>
    </div>
  );
}

// ----------------------------------------

// can also be used both, in same page.

//    app/products/[category]/page.tsx
//    app/products/laptop?page=2&sort=price

type Params = Promise<{
  category: string;
}>;

type SearchParams = Promise<{
  page?: string;
  sort?: string;
}>;

type PageProps = {
  params: Params;
  searchParams: SearchParams;
};

export default async function Page({ params, searchParams }: PageProps) {
  const { category } = await params;
  const { page, sort } = await searchParams;

  return (
    <div>
      <h1>{category}</h1>
      <p>{page}</p>
      <p>{sort}</p>
    </div>
  );
}

// -----------------------------------

//    app/products/[category]/page.tsx

//    app/products/laptop?page=2&sort=price

// params in client component.

("use client");

import { useParams } from "next/navigation";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();

  return <div>{id}</div>;
}

// ----------------------------------------------------

("use client");

import { useParams, useSearchParams } from "next/navigation";

export default function ProductPage() {
  const params = useParams(); // for dynamic value.

  const searchParams = useSearchParams(); // for query string.

  const category = params.category as string;
  const page = searchParams.get("page");
  const sort = searchParams.get("sort");

  return (
    <div>
      <h1>{category}</h1>
      <p>Page: {page}</p>
      <p>Sort: {sort}</p>
    </div>
  );
}

// -------------------------------------------

// app/products/[category]/[id]page.tsx

type Prop = {
  params: Promise<{
    category: string;
    id: string;
  }>;
};

async function ProductDetailsPage({ params }: Prop) {
  const { category, id } = await params;
  return (
    <div>
      ProdcutCategory - category: {category}, id: {id}
    </div>
  );
}

// --------------------------------------------------

/*  some other special files we creates when needed

    it can be created for specific route as well at root level for entire app.

    ├── layout.tsx
    ├── template.tsx
    ├── loading.tsx
    ├── not-found.tsx
    ├── error.tsx
    └── default.tsx

*/

// -------------------------------------------------

/*  layout.tsx

    layout.tsx is a special file used to define a shared UI that is common across multiple pages.
    
    it preserve state and remain mounted during navigation between routes that share the layout.

    It wraps pages using the children prop and is commonly used for navbars, sidebars, footers, and providers. 
     
    we have one root layout in app/layout.tsx that must define <html> and <body>

app/
├── layout.tsx
└── dashboard/
    ├── layout.tsx
    ├── profile/page.tsx
    └── settings/page.tsx

*/

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Website",
  description: "My Next.js application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav>Navbar</nav>
        {children}
        <footer>Footer</footer>
      </body>
    </html>
  );
}

// -------------------------------------------------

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

// ------------------------------------------------

/*  if we have both  layout.tsx and template.tsx

    the rending order.

    <Layout>
      <Template>
        <ProfilePage />
      </Template>
    </Layout>


    // most useCase of template.jsx is 

      1. if we want to show animation on route change
      2. if we dont want to persist state when route  change

      layout.tsx = shared UI.

      template.tsx = remount behavior.
    
*/

// -----------------------------------------------

/* loading.tsx
        
  loading.tsx is used to show instant loading UI while Server Component fetch data.
  This is part of React Suspense and Next.js streaming.
  Next.js automatically wraps the route segment in a React Suspense boundary, with loading.tsx file.
  So we don't need to manually create a Suspense boundary( <Suspense fallback={}></Suspense>) for route loading states.

  loading.tsx will not run for client component.(we define loading state in client component using useState())

app/
├── dashboard/
│   ├── loading.tsx
│   ├── page.tsx
|

we can create loading.tsx for each route.


*/
// loading.tsx
export default function Loading() {
  return <p>Loading dashboard...</p>;
}

// page.tsx
export default async function DashboardPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const posts = await response.json();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Total posts: {posts.length}</p>
    </div>
  );
}


// manual suspense boundry
import { Suspense } from "react";
import ProductList from "./ProductList";

export default function Page() {
  return (
    <div>
      <h1>Products</h1>

      <Suspense fallback={<p>Loading products...</p>}>
        <ProductList />
      </Suspense>
    </div>
  );
}

// ---------------------------------------------------

/*  not-found.tsx and notFound().

    not-found.tsx is a special file in App Router used to display a custom 404 page.
    
    not-found.tsx is used in two situations:

      1.  Unmatched route — 
            when the requested URL doesn't match any route in the application.

      2.  Resource not found — 
            when the route exists, but the requested data/resource doesn't exist, 
            and we explicitly call notFound().

    When you create a new Next.js App Router project, you typically get:

    app/
    ├── page.tsx
    ├── layout.tsx
    └── globals.css

    even if there is no not-found.tsx

    by default next.js provides default 404 page on unmatched route.


    we can create not-found.tsx 
    1.  at root level(for override default UI. its global not-found.tsx file. )
    2.  and for specific route segment as well.

*/

// app/not-found.tsx
export default function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}

// app/user/[id]/page.tsx
import { getUser } from "@/lib/user";
import { notFound } from "next/navigation";

type Prop = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: Prop) {
  const { id } = await params;

  const user = await getUser(id);

  if (!user) {
    notFound();
  }

  return <div>hello: {user?.name}</div>;
}

// ----------------------------------------------

/* error.tsx

    error.tsx is a special file in the Next.js App Router 
    that act as a route-level Error Boundary.

    It catches runtime errors that occur during rendering, data fetching.
    and displays a fallback UI instead of crashing the entire application.

    "error.tsx must be a Client Component."

    It receives:

      1.  error → the error object that was thrown.

      2.  reset() → a function that retries rendering route segment that failed.

      The primary purpose of reset() is to recover from transient (temporary) failures,
      such as temporary network error, temporary db not connected.

      When the user clicks Retry, 
      Next.js re-runs the Server Component and data fetching logic.

      If the error is caused by a coding bug, reset() will simply reproduce the same error until the code is fixed.


      *** In Next.js App Router, 
      errors bubble up to the nearest error.tsx in the route hierarchy,

      Error in app/user/page.tsx.   will handled by user/error.tsx

      Error in app/user/[id]/page.tsx → handled by app/user/error.tsx.

      Error in app/user/layout.tsx → not handled by app/user/error.tsx; it bubbles to app/error.tsx.

      Error in app/layout.tsx → not handled by app/error.tsx.
     
      
      app/
      ├── error.tsx
      ├── layout.tsx
      ├── global-error.tsx
      └── user/
          ├── layout.tsx
          ├── error.tsx
          └── [id]/
              └── page.tsx


        if error is in user/layout.tsx
        ❌ app/user/error.tsx will NOT catch this.
        ✅ app/error.tsx will catch it.

        if error is in app/layout.tsx
        ❌ app/error.tsx will NOT catch this.
        ✅ app/global-error.tsx will catch it.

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

/* 
    app/
    ├─ global-error.tsx
    └─ layout.tsx 

    global-error.tsx catches errors occurring in the root layout itself.

    must include <html>
    must include <body>
*/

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

      error.tsx handles runtime unexpected errors (e.g., database failure, API failure, coding bugs).

      not-found.tsx handles missing resources via notFound().

*/

// ------------------------------------------------

/* private folder

  folders prefixed with an underscore (_) are treated as private folders 
  and are ignored by the routing system.
  
  We use private folders to organize components, helper functions, utilities, and other files 
  that should not define routes.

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

/* route group ...

  A Route Group is a folder wrapped in parentheses () 
  that helps organize routes without affecting url.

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

/* Link component

    for navigation <Link> component is used instead of <a>

    import Link from "next/link";

    <Link href="/dashboard"> dashboard </Link>

*/
// to make active link style, we have to make it client component.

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

/* Parallel Routes

  we can render multiple independent UI sections simultaneously inside the same layout. 
  Each section is called a slot.

  this is useful in scenario where different section of the page load at varryin speed and 
  encounter unique errors.

  app/
  dashboard/
    layout.tsx
    page.tsx
    @team/
      page.tsx
      loading.tsx
    @analytics/
      page.tsx
      loading.tsx

    
  @team and @analytics are slots. 
  The @ folder name is not part of the URL.

  Next.js automatically injects each slot as a prop in layout.tsx file.

  They are useful for:

      Dashboards (sidebar + analytics + notifications)
      Modal overlays
      Split-screen interfaces
      Independent loading/error states
      Different pages updating without affecting each other

*/

export default function DashboardLayout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode;
  team: React.ReactNode;
  analytics: React.ReactNode;
}) {
  return (
    <>
      <header>Dashboard Header</header>

       <main>{children}</main>    {/* children belongs to  =>   app/dashboard/page.tsx */}

      <section>{team}</section>

      <section>{analytics}</section>
    </>
  );
}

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