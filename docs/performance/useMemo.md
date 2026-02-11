# useMemo

`useMemo` is a performance optimization Hook that lets you cache the result of a calculation between re-renders.

## Syntax
```tsx
const cachedValue = useMemo(calculateValue, dependencies);
```

### Parameters
- **`calculateValue`**: A pure function taking no arguments that returns the value you want to cache.
- **`dependencies`**: Array of reactive values used inside the function.

## When to use?
1. **Skipping expensive calculations**: If you have a loop sorting 10,000 items, verify it's actually slow, then wrap it in `useMemo`.
2. **Skipping re-rendering**: If you pass an object/array as a prop to a memoized child (`React.memo`), `useMemo` ensures the object reference stays stable, allowing the child to skip re-rendering.

## Example
```tsx
function TodoList({ todos, filter }) {
  // Only re-filter if 'todos' or 'filter' changes.
  const visibleTodos = useMemo(() => {
    return filterTodos(todos, filter);
  }, [todos, filter]);
  
  return <List items={visibleTodos} />;
}
```

## Caution
Don't use `useMemo` everywhere. It has overhead. Use it only when profiling shows it's necessary or when referential equality is important.
