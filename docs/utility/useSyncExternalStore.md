# useSyncExternalStore

`useSyncExternalStore` is a React Hook that lets you subscribe to an external store.

## Syntax
```tsx
const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?);
```

### Parameters
- **`subscribe`**: A function that takes a `callback` and subscribes to the store. Should return a cleanup function.
- **`getSnapshot`**: Function that returns the current value of the store.
- **`getServerSnapshot`**: Function that returns the snapshot used during server rendering.

## Why?
It solves the "tearing" issue in concurrent rendering. If an external store (like Redux, Zustand, or browser APIs like `window.innerWidth`) changes *during* a React render, simple `useEffect` subscriptions might result in inconsistent UI. This Hook ensures strict consistency.

## Example: Window Size
```tsx
function subscribe(callback) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

function getSnapshot() {
  return window.innerWidth;
}

function WindowTracker() {
  const width = useSyncExternalStore(subscribe, getSnapshot);
  return <p>Width: {width}</p>;
}
```
