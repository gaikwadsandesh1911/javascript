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

        when multiple server components make same GET fetch() request and
        they are rendered on same route( they are children of same page )

        instead of all components make same req multiple time, 
        next js makes only one req, and share response with all components
*/

// src/lib/getUser.js
export async function getUser() {

  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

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

      next js store fetched data from api request and datbse query
      with "use cache" directive
      
      next js re-use that data across multiple incoming request 
      instead of fetching it again every time.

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
 
     During the build process, Next.js prerenders statically rendered routes and 
     stores their HTML and RSC Payload on the server. 

     For subsequent requests, Next.js reuses the cached output instead of rendering the route again.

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

    Next.js stores the RSC Payload of visited or prefetched route<Link>, in the browser.

    That data is re-used during client side navigation, and also browser back, forward button
    instead of fetching from server every time.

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
      
       'use cache' directive cache the result of a function, rendered output of component, or entire page itself.
        so we can reuse the result, instead of executing it again for every request.
      
        You can use it at three levels:
           - Function level:    Cache the result of a function.
           - Component level:   Cache the rendered output of a component.
           - Page level:        Cache entire page output.

     
        - cacheLife()     controls how long cache data remain fresh.

        - cacheTag().     Assigns a tag, to cached data, 
                          so we can revalidate related cache entries using updateTag() or revalidateTag()
                          when we mutate data.

        - revalidatePath("/products")    invalidate cached content associated with a specific route path.
                                         other route using same data not automatically invalidate
                            
           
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
import { cacheLife } from "next/cache";

export default async function ProductsPage() {
  "use cache";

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

/*.  
      1. updateTag()
         Immediately expires tagged cache entries.
         It is useful when the user should see their own changes immediately.

      2. revalidateTag()
         It marks tagged cache entries as stale.
         Next time the data is requested, stale data can be served while fresh data is generated in the background.
         It is Useful for product catalogs and blog posts
     
*/

