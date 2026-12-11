/* React Router

    To implement client-side navigation in React applications, 
    react-router-dom library is used.

    It displays the appropriate component based on the URL, 
    without reloading entire page.

*/

npm install react-router-dom
        
import { BrowserRouter } from "react-router-dom";
import App from "./App";

function Main() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
export default Main;


import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}


/* BrowserRouter

    BrowserRouter is a router component that uses the browser's History API 
    to manage client-side navigation and keep the UI synchronized with the URL
    
    The components enclosed within BrowserRouter can use React Router features 
    such as Link, and useNavigate.
    
    
    Routes:  its container to Route
    
    Route:   it defines the URL using path prop and 
             using element prop it render appropriate component on that url.
*/


/* Link vs a

   Link is a React Router component that navigates between routes 
   without reloading full page. 

   A normal anchor tag (a) usually send request to the server, 
   causing a full page reload.

*/

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}

<a href="/about">About</a>



/* useNavigate()

    useNavigate hook navigate between routes programmatically through JavaScript code, 
    usually used on event handlers. 
    some use cases are, after login or registration, after updating records
 
*/

import { useNavigate } from "react-router-dom";

function Login() {
    
  const navigate = useNavigate();
  
  const handleLogin = async () => {

    // Login API request
    const response = await loginUser();

    if (response.success) {
      navigate("/dashboard");
    }

  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

navigate(-1); // Go back
navigate(1);  // Go forward

navigate("/dashboard", { replace: true });


/* Navigate

   Navigate component used to redirect to specified route on component renders.
  
   It is mostly use for protected route.

*/

import { Navigate } from "react-router-dom";

function Profile() {
    
  const isLoggedIn = false;

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <h1>Profile Page</h1>;
}

//-------------------------------------------

<Navigate to="/login" replace /> 
     // or 
<Navigate to="/login" replace={true} /> 


navigate("/login", { replace: true });

/*

 means don't add a new history entry; replace the current one instead.
 so the replaced entry is not available through the Back button.

For example, suppose a user is on the login page and successfully logs in. 
If we use navigate('/dashboard'), a new history entry is added, 
so the browser history becomes Home → Login → Dashboard.

But if we use navigate('/dashboard', { replace: true }), 
the current Login entry is replaced with Dashboard. 
So the history becomes Home → Dashboard.

This is useful when we don't want users to navigate back to the previous route 
using the browser's Back button."

*/



/* useParams()

   useParams hook used to access dynamic parameter value from the current URL.

   URL :  /users/101

*/

<Route path="/users/:id" element={<User />} />


import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams();

  return <h1>User ID: {id}</h1>;
}


/* useSearchParams()

   useSearchParams hook used to read and update query parameters in the URL.

   /products?category=mobile&page=2

  Query parameters are useful for search, filtering, sorting, and pagination.

*/

import { useSearchParams } from "react-router-dom";

function Products() {
    
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category");

  const page = searchParams.get("page");

  return (
    <div>
      <p>Category: {category}</p>
      <p>Page: {page}</p>

      <button
        onClick={() => setSearchParams({ page: "3" })}
      >
        Next Page
      </button>
    </div>
  );
}


/* useLocation
   
     useLocation() hook gives information about current url.

    It returns a location object containing properties such as:
      pathname – Current URL path.
      search – Query string, including ?.
      hash – URL hash.
      state – Data passed through navigation.
      key – Unique key associated with the location
    
*/

// if current url is is:    /products/101?category=mobile#reviews

import { useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();

  console.log(location);

  return <h1>Home Page</h1>;
}
// location.pathname.      /products/101
// location.search.        ?category=mobile
// location.hash.          #reviews



import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  function handleClick() {
    navigate("/product/101", {
      state: { productName: "iPhone" }
    });
  }

  return <button onClick={handleClick}>View Product</button>;
}


import { useLocation } from "react-router-dom";

function ProductDetails() {
  const location = useLocation();

  const product = location.state?.productName;

  return <h1>{product}</h1>;
}

//----------------------------------------------------------------

/* nested route
  
   Nested routes allow us to define child routes inside a parent route.

   The main purpose is to create a common layout for multiple related pages and 
   render their child components inside that layout using the Outlet component.

*/
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// An index route is the default child route rendered at the parent route's URL. It does not have its own path.


import { Outlet, Link } from "react-router-dom";

function DashboardLayout() {
  return (
    <div>
      <h1>Dashboard Layout</h1>

      <nav>
        <Link to="/dashboard">Home</Link>
        <Link to="/dashboard/profile">Profile</Link>
        <Link to="/dashboard/settings">Settings</Link>
      </nav>

      <Outlet />
    </div>
  );
}

//---–------------------------------------------------------

/* protected route.

   A Protected Route allows users to access a particular page 
   only if they satisfy a specific condition.

   mainly used for authentication.

*/

import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
    
  const isLoggedIn = true; // Example only

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}



import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

// - - - - - -

// protected route using children prop

import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isAuthenticated = true

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/login" element={<Login />} />
    </Routes>
  );
}


//-------------------------------------------------------------


/* code spliting
     
       code splitting means devide application javascript bundle into smaller chunk
       so browser doesn't have load entire js bundle at once.
       js is loaded whenever needed.
      
       it improves application initial load time.
      
      we implement these technique using react router feature like 
      lazy loading and suspense component

*/
/* lazy loading

  Lazy loading means component is loaded only when it is needed, 
  rather than loading everything upfront. 

  It helps reduce the initial JavaScript bundle size and 
  can improve the initial loading performance of an application.

   React provides:
     lazy() – Loads a component dynamically.
     Suspense – Displays fallback UI while the component is loading.

*/

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./Home"));
const Dashboard = lazy(() => import("./Dashboard"));
const Profile = lazy(() => import("./Profile"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Suspense>
  );
}
