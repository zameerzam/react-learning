# useCallback

`useCallback` caches a function definition between re-renders. It is essentially `useMemo` for functions.

## Syntax
```tsx
const cachedFn = useCallback(fn, dependencies);
```

## Why?
In JavaScript, `function() {} !== function() {}`. Every render creates a *new* function instance.
- This breaks `React.memo` optimizations on child components prop checks.
- This triggers `useEffect` if the function is a dependency.

## Usage
Prevent a child component from re-rendering uselessly:

```tsx
const handleSubmit = useCallback(() => {
  postData(url, data);
}, [url, data]);

// Child is memoized, so it only re-renders if 'onSubmit' reference changes
return <memoizedChild onSubmit={handleSubmit} />;
```

## Cheat Sheet
- `useMemo(() => fn, deps)` is equivalent to `useCallback(fn, deps)`.
