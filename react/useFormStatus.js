/* useFormStatus()

    is used .. to access the status of a parent component form submission, 
    such as whether the form is currently pending.

   it is used to display pending indicator, and 
   disable submit button while form is being submitted

*/

import { useFormStatus } from "react-dom";

async function registerAction(formData) {
    
  const name = formData.get("name");
  const email = formData.get("email");

  try {
    const response = await fetch(
      "http://localhost:5000/api/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.log(result.message);
      return;
    }

    console.log("Registration successful", result);

  } catch (error) {
    console.error(error);
  }
}

function Register() {
    
  return (
    <form action={registerAction}>
      <input name="name" placeholder="Name" />

      <input name="email" type="email" placeholder="Email" />

      <SubmitButton />
    </form>
  );
}

export default Register;

// ------------------------------------------------
// SubmitButton.jsx

import { useFormStatus } from "react-dom";

function SubmitButton() {

    const { pending, data, method, action } = useFormStatus();

    return (
        <button type="submit" disabled={pending}>
            {pending ? "Submitting..." : "Submit"}
        </button>
    );
}

export default SubmitButton;


/*


pending        Whether the parent form is currently submitting
data           FormData being submitted
method         Form submission method (get or post)
action         Function or URL associated with the form action

*/