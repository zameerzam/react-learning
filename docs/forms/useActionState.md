# useActionState

`useActionState` is a Hook designed to manage the state of an action (usually a form submission). It handles the pending state, errors, and the result data automatically.

## Syntax
```tsx
const [state, action, isPending] = useActionState(fn, initialState, permalink?);
```

### Parameters
- **`fn`**: The function to be called when the form is submitted or action triggered. It receives `(previousState, formData)`.
- **`initialState`**: The initial value of the state.
- **`permalink`** (optional): A string containing the unique URL for this form/action (used for Progressive Enhancement).

### Returns
1. **`state`**: The current state returned by the action function (or `initialState` initially).
2. **`action`**: A function to pass to the `<form action={...}>` prop or call manually.
3. **`isPending`**: Boolean indicating if the action is currently running.

## Usage

### Handling Form Errors
```tsx
// 1. Define Action
async function registerUser(prevState, formData) {
  const email = formData.get('email');
  if (!email.includes('@')) {
    return { error: 'Invalid email' };
  }
  await db.createUser(email);
  return { success: true };
}

// 2. Consume in Component
function RegisterForm() {
  const [state, action, isPending] = useActionState(registerUser, null);
  
  return (
    <form action={action}>
      <input name="email" />
      <button disabled={isPending}>Register</button>
      {state?.error && <p className="error">{state.error}</p>}
    </form>
  )
}
```

## Comparisons
- **vs `useState`**: `useActionState` automatically handles the "pending" and "success/error" cycle of an async operation, reducing boilerplate.
