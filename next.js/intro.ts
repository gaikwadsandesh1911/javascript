
/* Next.js

    Next.js is a React framework used to build full-stack web applications.
    
    React help us to build UI, 
    while Next.js provides additional features on top of react such as:
       file-based routing, server side rendering, static side generation, 
       server components, api handling and built in optimization.
/*

/*. React server component ( RSC )

    - by default every component is RSC in next.js App router.
    - Server Component executed on server and send its ready to display html and rsc payload to client
    - server component can also render child component as its children
    - RSC payload contains
    

   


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

