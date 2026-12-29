/*  Caching
     
    means storing previously generated or fetched data
    so, it can be re-use in future reqest.

*/

/*   Different level of caching:
     
     1. Request Memoization 
     2. Data Cache
     3. Full Route Cache
     4. Router Cache


     Revalidation – Updating cached data:

      - Time-based revalidation
      - revalidatePath()
      - revalidateTag()
      - updateTag()


*/


// enable cacheComponent in next.config.ts
// we need to restart our dev server
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
};

export default nextConfig;

//-----------------------------------------------------------------------------

/*  1. Request memoization

        If the same fetch() request is made multiple times 
        during single server render,

        Next.js reuses the result of first request,
        instead of making the same request again.
*/

async function getUser() {
  const response = await fetch("https://api.example.com/user");
  return response.json();
}

export default async function Page() {
  const user1 = await getUser();
  const user2 = await getUser();

  return <h1>{user1.name}</h1>;
}

// here only one fetch() request is made

//------------------------------------------------------------

/* 2. Data cache

      Next.js that stores the results of data-fetching operations, such as 
      API requests and database queries, and 
      
      reuses the cached data across multiple incoming requests 
      instead of executing the same operation every time.

      - use cache" directive can be used to cache the result of a function across multiple requests.

*/

// lib/data.ts

// caching fetch() data
import { cacheLife } from "next/cache";

export async function getUsers() {
  "use cache";

  cacheLife("hours");

  const response = await fetch("https://api.example.com/users");

  return response.json();
}

// caching db queries
import { cacheLife } from "next/cache";
import User from "@/models/User";

export async function getUsers() {
  "use cache";

  cacheLife("hours");

  const users = await User.find().lean();

  return users;
}
      
// src/app/users/page.js
import { getUsers} from "@/lib/getUsers";

export default async function UsersPage() {

  const data = await getUsers();

  return (
    <div>
      <h1>Users</h1>

      {data.users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}


/*. 3. Full route cache
 
     During the build process [ npm run build ], 
     Next.js stores rendered output [ HTML + RSC Payload ] of
     statically rendered route, on sever.

     For next subsequent requests, Next.js reuses that stoted output 
     instead of rendering the route again.

*/

// src/app/products/page.tsx
export default async function ProductsPage() {

  return (
    <main>

      <h1>Products</h1>

    </main>
  );
}


/*. 4. Router cache

    Next.js stores the RSC Payload of visited or prefetched route <Link>, in the browser.

    That data is re-used during client side navigation, and also browser back, forward button
    instead of fetching from server every time.



Prefetching means when a <Link> component enters the browser viewport, 
Next.js automatically loads the required route resources (RSC payload) in the background,
before the user clicks it,It makes navigation faster.

Remember: Automatic prefetching generally happens in production, not development

*/

//---------------------------------------------------------------------

// fetch function caching mechanism.

// 1. first req fetch data from api. and  store response in data cache.
 const response = await fetch(
  "https://api.example.com/products",
  {
    cache: "force-cache",
  }
);

// 2. no cache
const response = await fetch(
  "https://api.example.com/products",
  {
    cache: "no-store",
  }
);

// 3. time based cache
const response = await fetch(
  "https://api.example.com/products",
  {
    next: {
      revalidate: 3600,
    },
  }
);
      


// --------------------------------------------------


/* " use cache"
      
       'use cache' directive cache the result of a function, rendered output of component, and 
       renderd output of entire page itself.
        
        we can use it at three levels:
           - Function level:    Cache the result of a function.
           - Component level:   Cache the rendered output of a component.
           - Page level:        Cache rendered output of page.

     
        - cacheLife()     controls how long cache data remain fresh.

        - cacheTag("tagName").     Assigns a tag, to cached data, 
                          so we can revalidate related cache entries, 
                          using updateTag() or revalidateTag(), when we mutate data.

        - updateTag("tagName")
          Immediately expires tagged cache entries.
          It is useful when the user should see their own changes immediately.

        - revalidateTag("tagName")
          It marks tagged cache entries as stale.
          Next time the data is requested, stale data can be served while fresh data is generated in the background.
     

        - revalidatePath("/products")    invalidate cached content associated with a specific route path.
                                         if other route using same data not automatically invalidate

                        
*/
                            
           


// 1. function level caching

// lib data
import { connectDB } from "./db";
import Product from "./models/Product";
import { cacheLife } from "next/cache";

export async function getProducts() {

  "use cache";   // function level caching
   
  cacheLife("hours");   // cache for hours
  
  cacheTag("products");

  await connectDB();

  const products = await Product.find().lean();  // we have Product model

  return products;
}



// app/products/page.tsx
import { getProducts } from "@/lib/data";

export default async function ProductsPage() {

  const products = await getProducts();

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <p key={product._id.toString()}>
          {product.name}
        </p>
      ))}
    </div>
  );
}


// 2. component level caching

// components/ProductList.tsx
async function ProductList() {
  "use cache";
  
  cacheLife("hours")

  const products = await getProductsFromDB();

  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}



// 3. page level caching.

// app/products/page.tsx

"use cache"

import { cacheLife } from "next/cache";

export default async function ProductsPage() {
  

  cacheLife("hours");  

  const products = await getProducts();

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}

//-----------------------------------------------



