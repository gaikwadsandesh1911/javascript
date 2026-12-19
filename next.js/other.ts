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



