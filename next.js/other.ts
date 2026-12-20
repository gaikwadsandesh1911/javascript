/* navigation programatically
    
    means navigate user to another route through code.
    instead of <Link>

    - client side       useRouter()
    - server side       redirect()

*/

// client component redirect

'use client';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();

  function handleLogin() {
    // Login logic

    router.push('/dashboard');
  }

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

/* 
    router.push('/dashboard')	    Navigate to a route and add history entry.
    router.replace('/login')	    Navigate without adding a new history entry.
    router.back()	                Go to the previous history entry.
    router.forward()	            Go to the next history entry.
    router.refresh()	            Refresh the current route's Server Component data.
    router.prefetch('/dashboard')	Prefetch a route to improve navigation speed.

*/

//  server side redirect
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  return <h1>Dashboard</h1>;
}

// we also get redirect on NextResponse.redirect()

// ---------------------------------------------------------------


/*  Data fetching

    means retrieve data from external sources like database, api.

    1. Sequential Data Fetching:  
        where next request start only after current has completed.
        useful when next request depends on data of current request.


    2. Parallel Data Fetching:
        when multiple independent request start at same time and
        waiting for all of them to complete.
*/

// sequential data fetching
async function Dashboard() {

  // First request
  const userResponse = await fetch(
    'https://api.example.com/user'
  );

  const user = await userResponse.json();

  // Second request
  const ordersResponse = await fetch(
    `https://api.example.com/orders/${user.id}`
  );

  const orders = await ordersResponse.json();

  return (
    <div>
      <h1>{user.name}</h1>

      <h2>My Orders</h2>

      {orders.map((order) => (
        <p key={order.id}>{order.name}</p>
      ))}
    </div>
  );
}

export default Dashboard;


// parallel data fetching
async function Dashboard() {

  const [userResponse, productsResponse, categoriesResponse] = await Promise.all([
    fetch('https://api.example.com/user'),
    fetch('https://api.example.com/products'),
    fetch('https://api.example.com/categories')
  ]);

  const user = await userResponse.json();
  const products = await productsResponse.json();
  const categories = await categoriesResponse.json();

  return (
    <div>
      <h1>Welcome {user.name}</h1>

      <h2>Products</h2>
      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}

      <h2>Categories</h2>
      {categories.map((category) => (
        <p key={category.id}>{category.name}</p>
      ))}
    </div>
  );
}

export default Dashboard;


