# use (API) - Promise Usage

The `use` API allows you to "unwrap" a Promise directly inside a component.

## Syntax
```tsx
const data = use(promise);
```

## Behavior: Suspense
When `use(Promise)` is called:
1. If the Promise is **pending**, the component **Suspends**. React looks for the nearest `<Suspense fallback={...}>` parent and renders the fallback.
2. If the Promise **resolves**, the component re-renders with the data.
3. If the Promise **rejects**, the component throws an error (handled by Error Boundary).

## Usage
This replaces the need for `useEffect` data fetching in many cases, especially when working with simple fetch logic or Server Component data passing to Client Components.

```tsx
import { use, Suspense } from 'react';

const usersPromise = fetch('/api/users').then(r => r.json());

function UserList() {
  const users = use(usersPromise); // Suspends here!
  return <div>{users.length} Users</div>;
}

function App() {
  return (
    <Suspense fallback="Loading users...">
      <UserList />
    </Suspense>
  );
}
```

## Note on Caching
React **does not cache** the promise automatically for you in Client Components. You must ensure you are passing the *same* promise instance if you don't want to re-fetch on every render.
