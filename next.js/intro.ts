
/* Next.js

    Next.js is a React framework used to build full-stack web applications.
    
    - React mainly focus on building UI,

    - while Next.js provides additional features on top of react such as:
       file-based routing, server side rendering, static side generation, 
       server components, api handling and built in optimization.
/*

/* React server component ( RSC )

    - By default every component is server component in next.js App router,
      until we explicitly mark it as client component using "use client" directive.

    - Server Component executed on server and can directly access databases, 
      and use other server side resources like cookies and headers.

    - Server component can also render child component as its children and send props.

    - Next.js sends followings three things to the browser:
        1.  Server rendered HTML
        2.  RSC payload:
        3.  Client components js

      
    RSC Payload contains:
        1.  Rendered output of Server Components.
        2.  Info needed to reconcile component tree on  the client.
        3.  Reference to client component and props passed to client component.

*/

/*. Client component

    - client component is created using "use client" directive,
      at top of the file.

    - client-component also pre-rendered on server and generate intial HTML.

    - The server sends the generated HTML along with the necessary JavaScript references to the client.

    - The browser receives the HTML and displays the UI, 
      allowing users to see the initial content quickly.

    - Meanwhile, the browser downloads and executes the required JavaScript.

    - React hydrates the Client Component by attaching event handlers and 
      making the UI interactive."
*/

/*. Hydration

    Hydration is the process in which:
    React runs the Client Component's JavaScript in the browser, 
    attaches event handlers to the existing server-rendered HTML, and 
    makes the UI interactive without re-creating the entire HTML.

    for eg.
          The server sends a button as HTML. 
          During hydration, React attaches its click event handler so the button becomes interactive.

*/

/* hydration mismatch or hydration error

  A hydration mismatch occurs:

  when the HTML generated during server-side pre-rendering 
  does not match with 
  Initial HTML generated when React renders the Client Component in the browser.

  To prevent them, we should ensure that both renders produce the same initial output."

  -------

  As we know, client component also pre-render on server and generate HTML.
   
  After downloading the JavaScript, 
  React executes the Client Component in the browser and starts the hydration process.
   
  During hydration, 
  React expects the initial browser-rendered output to match the existing server-rendered HTML.
  
  If they don't match, React detects a mismatch and may throw a hydration error.

  - Causes of hydration mismatch:

    1.  Using timing functions directly during rendering.
        for eg. Date.now() or new Date() can return different values on the server and browser.

    2.  Accessing browser APIs directly during rendering.
        for example, accessing window, localStorage, or document 
        because these APIs are not available on the server

    3.  Invalid HTML nesting.
        for example, placing a <div> element inside a <p> element.
   

*/


// hydration error
"use client";

export default function Home() {
  return (
    <div>
      <h1>{new Date().toLocaleTimeString()}</h1>
    </div>
  );
}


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


