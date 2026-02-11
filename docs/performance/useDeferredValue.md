# useDeferredValue

`useDeferredValue` accepts a value and returns a new copy of the value that will defer to more urgent updates.

## Syntax
```tsx
const deferredValue = useDeferredValue(value, initialValue?);
```

## Usage
It is useful when parts of your UI (like a long list) are slow to render based on user input. You want the input to update instantly, but let the list "catch up".

```tsx
function App() {
  const [query, setQuery] = useState('');
  // Render the list with this "lagging" version
  const deferredQuery = useDeferredValue(query);

  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      
      {/* List filters based on deferredQuery, so it doesn't block input typings */}
      <SlowList text={deferredQuery} />
    </>
  );
}
```

## Comparison to `useTransition`
- Use `useTransition` when you have control over the *setter* (e.g. `setQuery`).
- Use `useDeferredValue` when you only receive the *value* (e.g. passed as a prop from parent).
