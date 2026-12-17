
/* Next.js

    Next.js is a React framework used to build full-stack web applications.
    
    - React mainly focus on building UI,

    - while Next.js provides additional features on top of react such as:
       file-based routing, server side rendering, static side generation, 
       server components, api handling and built in optimization.
/*

/*. React server component ( RSC )

    - by default every component is server component in next.js App router,
      until we explicitly mark as client component using "use client" directive.

    - Server Component executed on server and can directly access databases, 
      handle api, and can use other server side resources like cookies and headers.

    - server component can also render child component as its children and send props.

    - next.js sends followings to the browser
            - server rendered HTML for display initial UI, 
            - RSC payload for React to understand component tree and
            - client components js for hydration and interactivity.
              server component js not send to browser.
      
       The RSC Payload contains:
            - rendered output of Server Component,
            - references to Client Components, and the props passed to them
    
*/

/*. Client component

    - client component is created using "use client" directive,

    - It is also pre-rendered on server and generate initial HTML,

    - Browser recieves HTML and display initial UI.

    - Browser download necessory js bundle for client component sent from server.

    - React runs client component in browser, 
      attaching event handlers to make UI interacive in browser(hydration)

*/

/*. Hydration

    Hydration is a process, in which React runs client component in browser, 
    attach event handlers to existing server-rendered HTML and 
    make UI interactive in browser.

    for eg.
            The server sends a button as HTML. 
            During hydration, React attaches its click event handler so the button becomes interactive.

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
    it also generate different value for time.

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


