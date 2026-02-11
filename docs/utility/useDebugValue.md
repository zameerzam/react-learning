# useDebugValue

`useDebugValue` is a React Hook that lets you add a label to a custom Hook in React DevTools.

## Syntax
```tsx
useDebugValue(value, format?);
```

## Usage
It is only useful for **Custom Hooks**.

```tsx
function useOnlineStatus() {
  const isOnline = useSyncExternalStore(subscribe, getSnapshot);
  
  // DevTools will show "OnlineStatus: "Online"" or ""Offline""
  useDebugValue(isOnline ? 'Online' : 'Offline');
  
  return isOnline;
}
```

## Formatting
If calculating the value is expensive, pass a formatting function as the second argument.
```tsx
useDebugValue(date, date => date.toDateString());
```
