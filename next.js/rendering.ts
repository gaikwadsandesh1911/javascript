/* Rendering

    Rendering is the process of transforming react component code we write into UI
    that browser can display and interact with.
    
    In general we have different rendering strategies which decide 
    where and when HTML is generated — on the server or in the browser.
    
    In Next.js, rendering refers to when HTML is generated.
    In Next.js server component and client component HTML is also pre-render on server.
         


    ➡ Different Rendering Strategies:
    

    1.CSR (Client side Rendering):

        - HTML is initially rendered in browser.
        - JS executed in browser and generate UI.
        - Data fetching happens from browser.
        - eg. React application
        
    

    2.SSR (Server Side Rendering):

        - HTML is generated on server for each incoming request.
        - server fetch fresh data from db or api before rendering.
        - generated html send to the browser.
        - if client component, its js send to client, it is then hydrated.

    
    3.SSG (Static Site Generation):

        - HTML is generated at build time.
        - generated html can be re-used for multiple request.
        - suitable for content that do not change frequently like about page, document page

        - Flow:

            1. you command,  npm run build
            2. Next.js executes React Components and generate static HTML files and RSC payload.
               This files stored / deployed on server.
            3. When user request the page server simply serves these pre-generated HTML + RSC payload


    4.ISR (Incremental Static Regeneration):

        - static pages data become outdated.
        - ISR allow previously generated static pages to be updated after deployment
          without re-building entire application.
        - It uses re-validation period or on-demand revalidation

*/

// ISR: static pages re-generated after specified time, without re-building entire application.


export default async function BlogPage() {

  const res = await fetch(
     "https://api.example.com/blogs", 
     { next: 
      { revalidate: 60 } 
    }
  );

  const blogs = await res.json();

  return (
    <div>
      {blogs.map(blog => (
        <p key={blog.id}>{blog.title}</p>
      ))}
    </div>
  );
}
/*
     "In ISR, Next.js generates the page at build time and caches it. 
      During the revalidation period, users receive the cached page.

      After the period expires, for the next request:
        next.js display stale ( old cached ) data while regenerates page in the background. 
        Once regeneration succeeds, subsequent requests receive new content."

      This is the stale-while-revalidate behavior of ISR.
         - after 60sec page set for re-generation, and it takes 3sec to regenarate new content
         - during 61 to 63 all req got old stale data, on 64sec req we got new content.
           61sec to 63sec request, will not automatically update new content.
*/


// ------------------------------------------------------------------------------



/* Drawbacks of  SSR:

      - server renders HTML after data fetching, which increase response time.
      - client component become interactive, only after browser download js and 
        hydrate component, which takes time as well.

      These issues creates "all-or-nothing" which is pretty inefficient,
      especially when some part of app slower than other.
       

      To address this performance drawback, React 18 introduce Streaming technique.

*/


/*. server rendering techniques

     1. static rendering:

        - is rendering technique, where pages are pre-rendered during build time ( npm run build )
        
        - during build time Next generates:
            - HTML
            - RSC payload and
            - JS bundle required for client component
        These are stored in .next directory as static files, and serve without
        rendering page again on every request.

            
     2. dynamic rendering:

        - its rendering technique, where Components are rendered on the server at request time 
          instead of being pre-rendered at build time.

        - Next js auto switch to dynamic rendering for entire route, if it detect 
              dynamic function or dynamic api, such as:
              - cookies(), headers(), connections(), draftMode(), searchParams props, after()
      

    3. PPR - partial pre rendering

          PPR is rendering technique which combine static rendering and dynamic rendering on same route.
          
          - static part pre-render at build time and serve from cache
          - dynamic part rendered on server at request time, and 
            stream into page when ready.


    streaming:

        - streaming allow server sends to rendered UI to the browser in smaller chunks
          as they become ready, instead of waiting for the entire page to finish rendering.
          
        - It uses React Suspense component to show fallback UI for components that is loading.

          eg. suppose our dashboard page has three components:
              - Navbar, User Profile, Recent Orders.

              _ Navbar is static, User Profile uses dynamic function cookies() and 
                Recent Orders require DB queries.

              _ without streaming browser waits for entire page to finish rendering.
              
              _ with streamig, Navbar component sent first, 
                User Profile can dispaly its data when ready and Recent Orders can dispaly its data when ready.



*/

//--------------------------------------------------------

/* 

app/
  dashboard/
    layout.tsx
    page.tsx
    Navbar.tsx
    UserProfile.tsx
    RecentOrders.tsx

*/

// layout.tsx
import Navbar from "./Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}


// page.tsx
import { Suspense } from "react";
import UserProfile from "./UserProfile";
import RecentOrders from "./RecentOrders";

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Suspense fallback={<p>Loading profile...</p>}>
        <UserProfile />
      </Suspense>

      <Suspense fallback={<p>Loading orders...</p>}>
        <RecentOrders />
      </Suspense>
    </div>
  );
}

//  Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b p-4">
      <Link href="/dashboard" className="text-xl font-bold">
        My Dashboard
      </Link>

      <div className="flex gap-6">
        <Link href="/dashboard">Home</Link>
        <Link href="/dashboard/orders">Orders</Link>
        <Link href="/dashboard/settings">Settings</Link>
      </div>
    </nav>
  );
}

// UserProfile.tsx
import { cookies } from "next/headers";

export default async function UserProfile() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  const user = await getUser(token);

  return <h2>Welcome {user.name}</h2>;
}


// RecentOrders.tsx
export default async function RecentOrders() {
  const orders = await getOrdersFromDB();

  return (
    <div>
      <h2>Recent Orders</h2>

      {orders.map((order) => (
        <p key={order.id}>{order.name}</p>
      ))}
    </div>
  );
}

// ---------------------------------------------------------


/* prefetching..

     means loading resources of route before user navigate to it, 
     which makes navigation faster.

     prefetching happens automatically as Link component appears in viewport.
     
*/

import Link from "next/link";

export default function Home() {
  return (
    <Link href="/products">
      View Products
    </Link>
  );
}
     

// disable prefetching
<Link href="/products" prefetch={false}>
  Products
</Link>


// we can manually prefetch using useRouter() s,  prefetch() method
"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <button onMouseEnter={() => router.prefetch("/products")}>
      Products
    </button>
  );
}
