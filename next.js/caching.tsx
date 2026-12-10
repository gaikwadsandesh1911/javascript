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
    instead of fetching from server.

*/