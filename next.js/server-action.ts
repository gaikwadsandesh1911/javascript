/*  server action

    server action is async function that is executed on server, and
    can be called from server component and from client component as well 
    to perform server side operations such as create, update and delete.
    
    we define server action with "use server" directive.
    
    - in server component, server action connected to form on action attribute,
      when we submit form, server action receives formdata as argument.

    - in client component, we mostly use useActionState hook()
*/


'use server';

import User from '@/models/User';

export async function createUser(formData) {
  const name = formData.get('name');
  const email = formData.get('email');

  await User.create({
    name,
    email,
  });

  return {
    success: true,
  };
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

// update 
'use server';

import User from '@/models/User';

export async function updateUser(id, prevState, formData) {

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

// client component
'use client';

import { useActionState } from 'react';
import { updateUser } from '@/actions/user';

const initialState = {
  success: false,
  message: '',
};

export default function UserForm({ user }) {

  const updateUserWithId = updateUser.bind(null, user._id);
// if we have to send additional data to server action, we use bind() method.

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