
/* Next.js

    Next.js is a React framework used to build full-stack web applications.
    
    - React mainly focus on building UI,

    - while Next.js provides additional features on top of react such as:
       file-based routing, server side rendering, static side generation, 
       React Server Components, API handling and built in optimization.
/*

/* React server component ( RSC )

    - By default every component is server component in next.js App router.

    - Server Component executed on server and can directly access databases, 
      and use other server side resources like cookies, headers etc

    - Server component can also render child component as its children and send props.

    - Next.js sends followings three things to the browser:
        1.  Server rendered HTML to display UI immediately 
        2.  RSC payload  and 
        3.  JavaScript of the client component 

      
    RSC Payload contains:
        1.  Info which help react to reconcile component tree on  the client.
        2.  Reference of the client component and props passed from server component to client component.


    Reconcile means comparing the new React UI with the existing UI and determining what needs to change.

*/

/*. Client component

    - client component is created using "use client" directive, at top of the file.

    - client-component also pre-rendered on server and generate intial HTML.

    - The server sends the generated HTML and required JavaScript bundle of the client component.

    - React then hydrates the Client Component and make UI interactive."
*/

/*. Hydration

    Hydration is the process where React uses client component JavaScript
    to attaches event handlers and initialize component functinality,
    on existing server-rendered HTML, and makes the UI interactive.

    for eg.
          The server sends a button as HTML. 
          During hydration, React attaches its click event handler so the button becomes interactive.

*/

/*  Hydration mismatch or hydration error

     A hydration mismatch occurs:

     When server rendered HTML does not match with 
     Initial UI that react renders on client side during hydration.

     To prevent it, we should ensure that both renders produce the same initial output.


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


