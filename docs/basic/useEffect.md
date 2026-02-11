# useEffect

`useEffect` allows you to perform side effects in functional components. "Effects" are used to synchronize your component with an external system (like a server, DOM, or browser API).

## Syntax
```tsx
useEffect(setup, dependencies?);
```

### Parameters
- **`setup`**: The function with your Effect's logic. It can optionally return a **cleanup function**.
- **`dependencies`** (optional): The list of all reactive values referenced inside the `setup` code.

## Usage

### 1. Run on Every Render
Omit the dependency array. **Use caution**: this can cause performance issues or infinite loops.
```tsx
useEffect(() => {
  console.log("I run after every render");
});
```

### 2. Run Once (Mount/Unmount)
Pass an empty array `[]`. This tells React the effect doesn't depend on any props/state, so it never needs to re-run.
```tsx
useEffect(() => {
  const connection = createConnection();
  connection.connect();
  
  // Cleanup function (runs on unmount)
  return () => {
    connection.disconnect();
  };
}, []);
```

### 3. Run on Dependency Change
Pass variables to the array. The effect runs when any of them change (Object.is comparison).
```tsx
useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]);
```

## Best Practices
- **Data Fetching**: While you *can* fetch data in `useEffect`, modern React prefers Server Components, React Query, or `use(Promise)`.
- **Cleanup**: Always return a cleanup function if you create subscriptions, timers, or event listeners.
- **Race Conditions**: When fetching data, create an `ignore` flag to prevent stale responses from overwriting newer ones (see the `EffectDemo` in this project).
