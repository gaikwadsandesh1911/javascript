/* useActionState()

     is used to manage state through result returned by action function.

     It takes an action function and an initial state,
     then returns
         - state: updated value returned by the action function.
         - formAction: the Function that we pass to the form's action prop.
         - isPending: Boolean indicating whether the action is currently executing.
    
     action function is executed on user action, such as form submission
     it automatically receives two parameter:
        - prevState: The state returned by the previous execution of the action function. 
                     Initially, it is the initial state passed to useActionState.
        - formData: data submitted through form

    The action function perform required operation and returns a new state (result) that 
    becomes the updated state managed by useActionState.

*/

import { useActionState } from "react";

async function registerUser(prevState, formData) {
    
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const password = formData.get("password");

  // Frontend validation
  const errors = {};

  if (!name) {
    errors.name = "Name is required";
  } else if (name.length < 3) {
    errors.name = "Name must be at least 3 characters";
  }

  if (!email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email";
  }

  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  // Return validation errors
  if (Object.keys(errors).length > 0) {
    return {
      errors,
      message: "",
      success: false
    };
  }

  // API call only when validation succeeds
  try {
    const response = await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        errors: data.errors || {},
        message: data.message || "Registration failed",
        success: false
      };
    }

    return {
      errors: {},
      message: "Registration successful",
      success: true
    };

  } catch {
    return {
      errors: {},
      message: "Unable to connect to server",
      success: false
    };
  }
}

function App() {
    
  const initialState = {
    errors: {},
    message: "",
    success: false
  };

  const [state, formAction, isPending] = useActionState(registerUser, initialState);
  
  // navigate user on success.
  const navigate = useNavigate();  
  useEffect(() => {
    if (state.success) {
      navigate("/dashboard");
    }
  }, [state.success, navigate])

  return (
    <div>
      <h2>Register</h2>

      <form action={formAction} >

        <div>
          <input
            name="name"
            placeholder="Name"
          />

          {state.errors.name && (
            <p style={{ color: "red" }}>
              {state.errors.name}
            </p>
          )}
        </div>

        <div>
          <input
            name="email"
            type="email"
            placeholder="Email"
          />

          {state.errors.email && (
            <p style={{ color: "red" }}>
              {state.errors.email}
            </p>
          )}
        </div>

        <div>
          <input
            name="password"
            type="password"
            placeholder="Password"
          />

          {state.errors.password && (
            <p style={{ color: "red" }}>
              {state.errors.password}
            </p>
          )}
        </div>

        <button disabled={isPending}>
          {isPending ? "Registering..." : "Register"}
        </button>

      </form>

      {state.message && (
        <p style={{ color: state.success ? "green" : "red" }}>
          {state.message}
        </p>
      )}
    </div>
  );
}

export default App;