/* Rendering

    Rendering is the process of transforming component code we write into
    UI that user can see and interact.
    
    Next.js supports different rendering strategies which decide 
    where and when HTML is generated — on the server or in the browser.
    
    **** In Next.js, rendering refers to where and when the HTML is generated


    ➡ Different Rendering Strategies:
    

    1.CSR (Client side Rendering):

        - HTML is initially rendered in browser.
        - JS executed in browser and generate UI.
        - Data fetching happens from browser.
    

    2.SSR (Server Side Rendering):

        - HTML is generated on server for each incoming request.
        - server fetch fresh data before rendering.
        - generated html send to the browser.
        - if client component, it is hydrated then.

    
    3.SSG (Static Site Generation):

        - HTML is generated at build time.
        - generated html can be re-used for multiple request.
        - suitable for content that do not change frequently like about page, document page

        - Flow:

            1. you command,  npm run build / next build
            2. Next.js executes React Components and generate static HTML files and RSC payload.
               This files stored / deployed on server.
            3. When user request the page server simply serves these pre-generated HTML + RSC payload


    4.ISR (Incremental Static Regeneration):

        - static pages data become outdated.
        - ISR allow previously generated static pages to be updated after deployment
          without re-building entire application.
        - It uses re-validation period or on-demand revalidation

*/

// ISR: static pages re-generated after specified time without re-building entire application.
export const revalidate = 60;

export default async function BlogPage() {

  const res = await fetch(
     "https://api.example.com/blogs", 
     { next: { revalidate: 60 } }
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
        next.js display stale (old cached ) data while regenerates page in the background. 
        Once regeneration succeeds, subsequent requests receive new content."

      This is the stale-while-revalidate behavior of ISR.
         - after 60sec page set for re-generation, and it takes 3sec to regenarate new content
         - during 61 to 63 all req got old stale data, on 64sec req we got new content.
           61sec to 63sec request, will not automatically update new content.
*/


// ------------------------------------------------------------------------------



/* Drawbacks of  SSR:

      - server renders HTML after data fetching, which increase response time.
      - client component become interactive, after browser download js and 
        hydrate component, which takes time as well.

      These issues creates "all-or-nothing" which is pretty inefficient,
      especially when some part of app slower than other.
       

      To address this performance drawback, React 18 introduce Streaming technique.

       - SSR:         generate HTML on server
       - Streaming:   sending generated HTML progressively( as available, not waiting untill all rendering finishesh ) in chunks. 
       - Suspense:     Suspense is a React feature that allows us to display fallback UI while
                       a component is waiting for something, such as asynchronous data.

*/

/* Streaming

    Streaming is a rendering technique, that progressively delivers server-rendered UI to the browser.
    we can achieve streaming in next js
       1. by explicitly writing react <Suspense> component and 
       2. through loading.tsx file in App router route segment. 
    
*/


// Suspense
import { Suspense } from "react";

async function Analytics() {
  const res = await fetch("https://api.example.com/analytics");

  const data = await res.json();

  return <div>{data.totalSales}</div>;
}

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Suspense fallback={<p>Loading analytics...</p>}>
        <Analytics />
      </Suspense>
    </div>
  )
}

// route segment

/*
app/
  dashboard/
    page.tsx
    loading.tsx
*/

// loading.tsx
export default function Loading() {
  return <p>Loading dashboard...</p>;
}


// page.tsx
export default async function Dashboard() {
  const res = await fetch("https://api.example.com/dashboard");

  const data = await res.json();

  return <h1>{data.title}</h1>;
}



/* PPR - partial pre rendering

    PPR is rendering technique in next js, that combine 
    static rendering and dynamic rendering on same page.

    - static part pre-render at build time
    - dynamic part rendered on server at request time, and stream into page when ready.

*/

import { Suspense } from "react";
import { cookies } from "next/headers";


// dynamic content
async function UserCart() {
  const cookieStore = await cookies();

  const userId = cookieStore.get("userId")?.value;

  return <div>Cart for user: {userId}</div>;
}



export default function ProductPage() {
  return (
    <div>
      <h1>Product Details</h1>

      <p>Product description goes here.</p>

      <Suspense fallback={<p>Loading cart...</p>}>
        <UserCart />
      </Suspense>
    </div>
  );
}