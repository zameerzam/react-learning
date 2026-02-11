# useFormStatus

`useFormStatus` is a Hook that gives you status information about the last form submission.

**Crucial**: This Hook must be called **inside a component that is rendered within a `<form>`**. It will not work in the component that renders the `<form>` itself.

## Syntax
```tsx
const { pending, data, method, action } = useFormStatus();
```

## Properties
- **`pending`**: Boolean. `true` if the parent `<form>` is currently submitting.
- **`data`**: `FormData` object containing the data being submitted.
- **`method`**: String. HTTP method (get/post).
- **`action`**: Reference to the action function.

## Usage

### Creating a smart "Submit" button
Instead of passing `isPending` props down through layers of components, you can use `useFormStatus` in the leaf component.

```tsx
function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button disabled={pending}>
      {pending ? 'Saving...' : 'Save'}
    </button>
  );
}

function App() {
  return (
    <form action={saveAction}>
      <input name="data" />
      {/* Button automatically knows status */}
      <SubmitButton /> 
    </form>
  );
}
```
