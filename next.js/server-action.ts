/*  server action

    server action is async function that is executed on server, and
    can be called from server component and from client component as well 
    to perform server side operations such as create, update and delete.
    
    we define server action with "use server" directive.
    
    - in server component, server action connected to form on action attribute,
      when we submit form, server action receives formdata as argument.

    - in client component, we mostly use useActionState hook() to manage state
*/

// just to work on server side

import User from '@/models/User';

export async function createUser(formData) {
  'use server';
  const name = formData.get('name');
  const email = formData.get('email');

  await User.create({
    name,
    email,
  });

}


// page.tsx
import { createUser } from '@/actions/user';

export default function UsersPage() {
  return (
    <form action={createUser}>
      <input
        type="text"
        name="name"
        placeholder="Enter name"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Enter email"
        required
      />

      <button type="submit">
        Create User
      </button>
    </form>
  );
}

//-------------------------------------

// To work on client side with state management

export async function createUser(prevState, formData){
  "use server"
  //....
}

// page.tsx
export  default async function UserPage() {
  return(<UserForm/>)
}

// UserForm.tsx
'use client';

import { useActionState } from 'react';
import { createUser } from '@/actions/user';

const initialState = {
  success: false,
  message: '',
};

export default function UserForm() {

  const [state, formAction, isPending] = useActionState(createUser, initialState);

  return (
    <form action={formAction}>

      <input name="name" placeholder="Name" required />

      <input name="email" placeholder="Email" required />

      <button disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit'}
      </button>

      <p>{state.message}</p>
    </form>
  );
}

//------------------------------------------------

// update server action


import User from '@/models/User';

export async function updateUser(id, prevState, formData) {
  
  'use server';

  const name = formData.get('name');
  const email = formData.get('email');

  await User.findByIdAndUpdate(
    id,
    { name, email },
    { new: true, runValidators: true }
  );

  return {
    success: true,
    message: 'User updated successfully',
  };
}


// app/users/[id]/page.jsx

import User from '@/models/User';
import { connectDB } from '@/lib/db';
import UserForm from './UserForm';

export default async function Page({ params }) {
  await connectDB();

  const { id } = await params;

  const user = await User.findById(id).lean();

  if (!user) {
    return <p>User not found</p>;
  }

  return (
    <UserForm
      user={{
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
      }}
    />
  );
}


// UserForm.tsx
'use client';

import { useActionState } from 'react';
import { updateUser } from '@/actions/user';

const initialState = {
  success: false,
  message: '',
};

export default function UserForm({ user }) {

  // if we have to send additional data to server action, we use bind() method.
  const updateUserWithId = updateUser.bind(null, user._id);

  const [state, formAction, isPending] = useActionState(updateUserWithId, initialState);

  return (
    <form action={formAction}>

      <input name="name" defaultValue={user.name} />

      <input name="email" defaultValue={user.email} />

      <button disabled={isPending}>
        {isPending ? 'Updating...' : 'Update'}
      </button>

      <p>{state.message}</p>
    </form>
  );
}


// ------------------------------------------------------------

/* Form component:

    - It enhance standard HTML form by providing client-side navigation and 
      automatic prefetching of route assigned on action attribute.
      <Form action="/products"> </Form>

    - When we assign a route to the action attribute,
      the form data is automatically appended to the destination URL as query parameter.
      
      for eg.  When the user enters laptop in input  box and submits, 
      Next.js navigates to:      /products?query=laptop

      We can access these parameters in the destination page through the searchParams prop and
      use them to implement features like product searching, filtering, and sorting.

    - we can also pass Server action on action attribute to perform operations like
      create, update or delete records in database.

*/

import Form from "next/form";

export default function SearchForm() {
    return (
        <Form action="/products">
            <input
                type="text"
                name="query"        // important
                placeholder="Search products"
            />

            <button type="submit">Search</button>
        </Form>
    );
}

// When the user enters laptop and submits, 
// Next.js navigates to:      /products?query=laptop

// products/page.tsx
export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ query?: string }>;
}) {
    const { query } = await searchParams;
    // perform db operations

    return <h1>hello</h1>;
}

