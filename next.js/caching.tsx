//  by default Next.js decides whether the route to be static or dynamic.

        export const dynamic = "force-static";
        /*  
            -   Force this route to be statically rendered.
            -   The page is generated at build time and stores HTML + RSC Payoad
                    and served from the Full Route Cache.
        */

        export const dynamic = "force-dynamic";
        /* 
            -   Force this route to be dynamically rendered.
            -   The page is rendered on every request and bypasses the Full Route Cache.
        */

        export const revalidate = 60;
        /* 
            -   This enables Incremental Static Regeneration (ISR) for the entire route
            -   Initially Generate this page statically ( at build time ), 
                    but regenerate it in the background at most once every 60 seconds."
        */

// ---------------------------------------------------------

        await fetch(url, {
            cache: "force-cache",
        });
        // "Store this fetch() response in the Data Cache and reuse it for future requests."


        await fetch(url, {
            cache: "no-store",
        });
        // "Never cache this response. Always fetch fresh data."


        await fetch(url, {
            next: {
                revalidate: 60,
            },
        });
        /* 
            "Cache this fetch() response in the Data Cache, 
            but consider it stale after 60 seconds. 
            The next request after 60 seconds will trigger a background revalidation and make new fetch call."
        */

// ---------------------------------------------------------


/* use cache


    ***
        The Data Cache only caches fetch() responses.

        database queries are not cached by default, we use
        Next.js "use cache" to cache db queries

        "use cache" is a Next.js cache directive that tells Next.js 
        to cache the result of a Server Component or async function.

*/

//  cache whole server component
export default async function Page() {
  "use cache";

  const users = await prisma.user.findMany();

  return <UserList users={users} />;
}



// cache function result
async function getUsers() {
  "use cache";

  return prisma.user.findMany();
}

// ---------------------------------

// By default, cached entries are long-lived. You can control them:

import { cacheLife } from "next/cache";

async function getUsers() {
  "use cache";

  cacheLife("minutes");

  return prisma.user.findMany();
}

// OR

import { cacheTag } from "next/cache";

async function getUsers() {
  "use cache";

  cacheTag("users");

  return prisma.user.findMany();
}

// Then re-validate after mutation( Create, Update, Delete )

revalidateTag("users");



// ----------------------------------------------------------

/*  Router Cache (client side)

    It's a in-memory cache on client-side that stores RSC payloads.
    It helps avoid unnecessary requests and makes navigation faster.

    1. Navigation between pages.

        When you visit a page and then navigate away, 
        Next.js stores that page's RSC payload in the router cache.

        /dashboard → /profile → back to /dashboard

        /dashboard is restored from the router cache, so no new server request is needed (unless the cache is invalidated).

    
    2. Browser Back and Forward buttons.

        The cache preserves previously visited routes.

    3. Pre-fetching with <Link>

        By default, links in the viewport are prefetched.

        <Link href="/about">About</Link>

        When the user hovers or the link becomes visible, 
         Next.js fetches the RSC payload and stores it in the router cache. Clicking the link feels instant

    
    4. Layout reuse and loading state(loading.tsx) also cached.

        Shared layouts remain cached across navigations.

        app
        ├── layout.js
        ├── dashboard
        │   ├── layout.js
        │   ├── analytics/page.js
        │   └── settings/page.js

        /dashboard/analytics → /dashboard/settings

        Root layout and dashboard/layout.js component stays cached and isn't re-rendered.
        only the page segment is fetched.( partial rendering )

    

    5. Invalidation

        The router cache is cleared when:

            The page is fully reloaded (F5).
            router.refresh() is called.
            revalidatePath() or revalidateTag() invalidates cached data.
            Cookies are changed (login/logout scenarios).
            Cache lifetime expires. 
                
 
*/

// --------------------------------------------------------


/* Full Route Cache and Data Cache are independent.

        Disabling the Full Route Cache means the page is rendered on every request.

        However, data may still comes from the Data Cache.

        To disable Full Route Cache:
            - export const dynamic = 'force-dynamic'

        To disable the Data Cache, use:
            - fetch(url, { cache: 'no-store' })
            - fetch(url, { next: { revalidate: 0 } })

    
        To disable database queries, avoid wrapping them with 'use cache'.

        When both caches are disabled, every request reaches
        the actual database or external API.

*/

// --------------------------------------------------------


/*  Caching
     
    means storing previously generated or fetched data
    so, it can be reuse in future reqest.

*/

/*   Different level of caching:
     
     1. Request Memoization – Avoiding duplicate fetch requests during a render.

     2. Data Cache – Storing and reusing fetched data.

     3. Full Route Cache – Caching generated HTML and RSC payload.

     4. Router Cache – Storing RSC payloads on the client side.



     Revalidation – Updating cached data:
        - Time-based revalidation
        - revalidatePath()
        - revalidateTag()
        - updateTag()


*/

/*  1. Request memoization

        when multiple server components make same GET fetch() request and
        they are rendered on same route( they are children of same page )

        instead of all components make same req multiple time, 
        next js makes only one req, and share response with all components
*/

// src/lib/getUser.js
export async function getUser() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  return response.json();
}

// src/components/UserDetails.js
import { getUser } from "@/lib/getUser";

export default async function UserDetails() {
  const user = await getUser();

  return (
    <div>
      <h2>User Details</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

// src/components/UserAddress.js
import { getUser } from "@/lib/getUser";

export default async function UserAddress() {

  const user = await getUser();

  return (
    <div>
      <h2>User Address</h2>
      <p>City: {user.address.city}</p>
      <p>Street: {user.address.street}</p>
    </div>
  );
}

// src/app/page.js
import UserDetails from "@/components/UserDetails";
import UserAddress from "@/components/UserAddress";

export default function Home() {
  return (
    <main>
      <UserDetails />
      <UserAddress />
    </main>
  );
}

//------------------------------------------------------------

/* 2. Data cache

      next js store fetch data from api request and 
      re-use that data across multiple incoming request 
      instead of fetching it again every time.

*/

// src/lib/getProducts.js
export async function getProducts() {
  const response = await fetch(
    "https://dummyjson.com/products",
    {
      cache: "force-cache",    // cache 
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

// how long you want to cache
const response = await fetch(
  "https://dummyjson.com/products",
  {
    next: {
      revalidate: 3600,  // cache for an hour.
    },
  }
);


// src/app/products/page.js
import { getProducts } from "@/lib/getProducts";

export default async function ProductsPage() {
  const data = await getProducts();

  return (
    <div>
      <h1>Products</h1>

      {data.products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}


/*. Full route cache
 
     During the build process, Next.js prerenders statically rendered routes and 
     stores their HTML and RSC Payload on the server. 

     For subsequent requests, Next.js reuses the cached output instead of rendering the route again.

*/

// enable cache component in next.config.ts
const nextConfig = {
  cacheComponents: true,
};

module.exports = nextConfig;


// src/app/products/page.tsx
export default async function ProductsPage() {

  "use cache";   // makes page output cachable.

  const response = await fetch(
    "https://dummyjson.com/products"
  );

  const data = await response.json();

  return (
    <main>
      <h1>Products</h1>

      {data.products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </main>
  );
}


/*. Router cache

    Next.js stores the RSC Payload of visited or prefetched <Link> route segments in the browser.

    That data is re-used during navigation, and also browser back, forward button
    instead if fetching from server.

*/