# useId

`useId` is a React Hook for generating unique IDs that can be passed to accessibility attributes.

## Syntax
```tsx
const id = useId();
```

## Why not `Math.random()`?
- **SSR Mismatches**: `Math.random()` generates different values on server and client, causing hydration crashes. `useId` guarantees consistency.
- **Stability**: The ID stays the same across re-renders.

## Usage
Connecting a label to an input, or `aria-describedby`.

```tsx
function PasswordField() {
  const hintId = useId();
  
  return (
    <>
      <input type="password" aria-describedby={hintId} />
      <p id={hintId}>Password should be 8 characters.</p>
    </>
  );
}
```

**Note**: Do not use it for `key` props in a list. Use your data's unique ID for that.
