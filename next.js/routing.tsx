/*  Routing (App router);


    - Next.js uses file based routing.

    - app directory is used to define application routes.
      where folder inside app directory represents URL and
      spicial files define UI and behaviour of that route.

        - page.tsx              define UI of the route.
        - layout.tsx            defines shared UI for routes. It preserve state and does not render during navigations.
        - template.tsx          simillar to layout. It reset state and render during navigations.
        - loading.tsx           display fallback UI while route segment content is loading. It uses React Suspense Boundry.
        - error.tsx             handles runtime errors in route segment using Error Boundry. must be client component.
        - global-error.tsx      handle error at root layout kevel. It replaces root layout so must have <html> and <body> tag.
        - not-found.tsx         displays custom UI when resource or route not found. we trigger it using notFound().
        - default.tsx           provide fallback UI for unmatched parallel route slot(@folder_name) during full page reload.
        - route.ts              define api endpoints using HTTP methods.

        - proxy.ts              intercept request in betn before reach to destination and modify it like redirect, auth check.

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


      - <Link>                  →     for client-side navigation

*/

// --------------------------------------

/* Nested route

    - means route inside another route.

    app/
    └─ dashboard/
        ├─ page.tsx
        └─ settings/
            └─ page.tsx


    /dashboard
    /dashboard/settings.         

*/

// --------------------------------------


/* params and searchParams

  - params and searchParams both are available as a prop in page.tsx
    
  - params is used to access dynamic value from dynamic route.

  - searchParams is used to access query parameters from the URL.
    It is commonly used for filtering, sorting, pagination, searching.

  
  In client component we use:
    - useParams()             to access dynamic value
    - useSearchParams()       to access and set query parameter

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

    - allow us to create multiple dynamic URL, within nested route structure.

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
    then, instead of creating multiple nested dynamic url
    we create catch-all or optional catch-all route segments.

  - They capture the remaining URL segments(means url that come after fixed or parent route) and 
    return them as an array of strings.
    
    /docs/react/hooks/useState

   - /docs              fixed or parent route
   - /react             remaining 1
   - /react/hooks       remaining 2

    const slug = ["react", "hooks", "useState"];

   

  1. Catch-all Route ([...slug])

    - It must capture atleast one url segment after fixed or parent route.
      on fixed route Next.js returns 404(Not Found) error.

    - It is created by using single square brackets, 
      with three dots followed by the parameter name inside bracket.


  2. Optional Catch-all Route ([[...slug]])

    - It capture zero or more URL segments after fixed or parent route.

    - it is created by using double square brackets, 
      with three dots followed by the parameter name inside brackets.
    
    
    1.  Catch-all Route  ([...slug])

        app/
        └── docs/
            └── [...slug]/
                └── page.tsx
        
      Requests handled:

        ✅/docs/react
        ✅/docs/react/hooks
        ✅/docs/react/hooks/useState
        ❌ /docs


    
    2.  Optional Catch-all Route  ([[...slug]])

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

// not-found.tsx      

/*  
    - used to display a custom 404 UI when a requested route or resource is not found.
    
    - We can trigger it programmatically using notFound()

    - if we not create it. Next.js has a default not-found response.

app/
 ├── not-found.tsx.            // if not create, have default one.
 ├── page.tsx
 └── dashboard/
      ├── page.tsx
      └── not-found.tsx.      // for  /dashboard url

*/

import { notFound } from "next/navigation";

if (!user) {
  notFound();
}

// --------------------------------------------------------------------------------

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

// services/user.ts
export async function getUser(id: string) {
  const res = await fetch(`https://api.example.com/users/${id}`);

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }

  return res.json();
}


// app/users/[id]/page.tsx
import { notFound } from "next/navigation";
import { getUser } from "@/services/user";

export default async function UserPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) notFound();

  return <h1>{user.name}</h1>;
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

    - Used to define common UI, that is shred across multiple pages.
    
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
    and @folderName is not inclueded in the URL
    
  - Next.js automatically injects each slot as a prop in layout.tsx file.

  - each slot can have its own page.tsx, loading, error, not-found, layout and
    default.tsx file


complex-dashboard/
├── layout.tsx
├── page.tsx
├── default.tsx
│
├── @analytics/
│   ├── page.tsx
│   ├── default.tsx
│   ├── layout.tsx      
│   ├── overview/
│   │   └── page.tsx
│   └── revenue/
│       └── page.tsx
│
└── @notifications/
    ├── page.tsx
    └── default.tsx

- Inside the complex-dashboard route, we have two named parallel route slots:
    - @analytics
    - @notifications
  However, Next.js also considers children (injected into layout.tsx) an implicit Parallel Route slot.

- Now, @analytics contains nested routes such as overview and revenue, 
  but @notifications does not have corresponding nested routes.

    Since parallel route slots are independent, but their route matching must be compatible, 
    we need fallback handling for unmatched slots.


  Why do we need default.tsx?

    - We need default.tsx in @notifications because 
      it has no matching nested routes for overview and revenue.

    - We also need default.tsx inside complex-dashboard because 
      children is itself an implicit parallel route slot.


  What happens when we visit /complex-dashboard/revenue?

    - Next.js attempts to resolve the URL across all three slots.

        Slot	                    Matching route

      1. children	              No matching revenue/page.tsx

      2. @analytics	            Has revenue/page.tsx

      3. @notifications	        No matching revenue/page.tsx

    Next.js uses the corresponding fallback files:

    - complex-dashboard/default.tsx handles children.

    - @notifications/default.tsx handles notifications.

    - The analytics slot renders revenue/page.tsx.


  default.tsx is particularly important during hard navigation (such as refreshing the browser), 
  when Next.js cannot recover the active state of an unmatched slot.

  During soft navigation, Next.js can preserve the previously active UI of unmatched slots.

  
  Interview-ready conclusion:

  Parallel Routes allow multiple independent sections to render within a shared layout. 
  However, when one slot contains additional routes, we must account for unmatched sibling slots. 
  
  The implicit children slot also needs fallback handling, 
  which is why we may need a root-level default.tsx.


  An unmatched slot occurs when a parallel route slot 
  does not have a page matching the current URL.

  During soft navigation, Next.js can preserve the previously active UI of that slot. 
  
  During hard navigation, it uses default.tsx because 
  the previous active state cannot be recovered from the URL.

  active state simply means the content that is currently 
  being displayed inside a particular parallel route slot.
  
*/

import React from "react";

export default function ComplexDashboardLayout({
  children,
  analytics,
  notifications,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  notifications: React.ReactNode;
}) {
  return (
    <div>
      <main>{children}</main>
      <div className="grid grid-cols-2 gap-1">
        <section>{analytics}</section>
        <section>{notifications}</section>
      </div>
    </div>
  );
}


// ---------------------------------------------------------------------

/* Intercepting Routes

  [ 
      intercept means stop or catch something.
      while it is on its way to its destination.
  ]

  Intercepting Routes allow us to intercept navigation to perticular route and 
  display its content within current layout, typically as a modal,
  instead of displaying it as a full page.

  for eg.
  - we have product listing page like.             /products
  - each product has its own deatils page like    /products/iphone-15/
  - when we click on /iphone-15, we intercept navigation to products/phone-15/ and
    display its content in  /products layout as a modal.
  - If the user directly visits /products/iphone-15/ or refreshes the page, 
    Next.js displays the full product details page.

  They are commonly used with Parallel Routes to implement modal experiences, 
  such as photo previews, product details, or login dialogs. 

  During soft navigation, the destination can be displayed inside a modal. 
  During hard navigation, the actual route page is rendered.
   
  we create an Intercepting Route using special folder naming conventions such as 
  (.)folderName, (..)f, (...)f.

  (.) Intercept a route at the same level
  (..) one level above
  (..)(..) two levels above
  (...) from root app directory


app/
├── layout.tsx
├── products/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── [id]/              // full page, will show on hard reload
│   │   └── page.tsx
│   └── @modal/           // parallel route
│       ├── default.tsx
│       └── (.)[id]/      // intercept route
│           └── page.tsx

// this is an eg. of parallal intercept route

*/

//      app/products/layout.tsx
export default function ProductsLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}


// app/products/@modal/(.)[id]/page.tsx
"use client";

import { useRouter } from "next/navigation";

export default function ProductModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg">
        <h1>Product Details Modal</h1>

        <p>Product details will appear here.</p>

        <button onClick={() => router.back()}>
          Close
        </button>
      </div>
    </div>
  );
}

