
/* Next.js

    Next.js is a React framework used to build full-stack web applications.
    
    React help us to build UI, 
    while Next.js provides additional features on top of react such as:
       file-based routing, server side rendering, static side generation, 
       server components, api handling and built in optimization.
/*

/*. React server component ( RSC )

    - by default every component is server component in next.js App router.

    - Server Component executed on server and can directly access databases, 
      handle api, and can use other server side resources

    - server component can also render child component as its children and send props.

    - next.js sends: 
            - server rendered HTML for display initial UI, 
            - RSC payload for React to understand component tree and
            - client components js for hydration and interactivity.
      
       The RSC Payload contains:
            - rendered output of Server Component,
            - references to Client Components, and the props passed to them
    
*/

/*. Client component

    - client component is created using "use client" directive,
      It is also pre-rendered on server and generate initial HTML,

    - Browser recieves HTML and display UI and download javascript

    - React uses that javascript to hydrate component, 
      by attaching event handlers to make UI interacive in browser.

*/

/*. Hydration

    Hydration is a process, in which React initialize component logic and 
    attach event handlers to existing server- renderd html.
    hydration make UI interactive in browser.

*/

/* hydration mismatch or hydration error

   as we know, client component also pre-render on server and generate HTML.
   after downloading javascript, React execute client component again in browser.

   React expect, initial client side rendered output to match with existing server rendered HTML.

   if they dont match, React detect mismatch during hydration.

   - causes of hydration mismatch:
        1. use timing function without useEffect.
        2. access browser api without directly without useEffect.
        3. invalid HTML nesting, div tag inside p.
   

*/

"use client";

export default function Home() {
  return (
    <div>
      <h1>{new Date().toLocaleTimeString()}</h1>
    </div>
  );
}

/*
    when client component pre-render on server it generate html with different value for time.

    and when browser execute client component again after downloading javascript,
    it also generate different value for time

    React detect hydration mismatch
*/

// solution to hydration mismatch
"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);

  return (
    <div>
      <h1>{time || "Loading..."}</h1>
    </div>
  );
}

/* 
   Both server and initial browser rendering display Loading....
   After hydration, the browser displays the actual time.

*/


// ---------------------------------------------------------

/* Core Features of Next.js

    1. File-Based Routing (App Router)
            Create routes using folders/files. ( no need of react router )

    2. Server-Side Rendering (SSR)
            Pages are rendered on the server.
                Benefits:
                    Better SEO
                    Faster first contentful paint (first paint in react is empty screen)
                
    3. Static Site Generation (SSG)
            Some Pages we can generate at build time.
                Benefits:
                    Extremely fast, 
                    great for static side where content is not chaged frequently like blog website.

    4. Incremental Static Regeneration (ISR)
            Benefits:
                Updates static pages without re-building the entire app.
                it Combines speed of SSG with dynamic updates

    5. API Routes / Full-Stack Support
            We can create backend endpoints inside the same project.

    6. Built-in Optimization

            Image Optimization Using <Image />
                Benefits:
                    Lazy loading
                    Responsive images
                    Smaller image sizes
            
            Font Optimization
                Automatic font loading optimization

    7. Automatic Code Splitting
            Only necessary JavaScript is loaded per page.
                Benefits:   
                    Faster performance
                    Reduced bundle size
*/

// ---------------------------------------------------------

