# useState

`useState` is the most fundamental Hook for adding state to functional components. It allows you to preserve values between renders and trigger re-renders when those values change.

## Syntax
```tsx
const [state, setState] = useState(initialState);
```

### Parameters
- **`initialState`**: The value you want the state to be initially. 
  - If you pass a function (initializer), it will be treated as an **initializer function**. It should be pure, take no arguments, and return the initial value. React will call it only during the initial render.

### Returns
Returns an array with exactly two values:
1. **`state`**: The current state. During the first render, it will match `initialState`.
2. **`setState`**: The set function that lets you update the state to a different value and trigger a re-render.

## Usage

### 1. Basic Update
You can pass the new value directly to the set function.
```tsx
const [count, setCount] = useState(0);

// ...
setCount(count + 1);
```

### 2. Functional Update
If the new state depends on the previous state, always use a **functional update**. This ensures you are working with the most recent state value, avoiding stale closure issues.

```tsx
setCount(prevCount => prevCount + 1);
```

### 3. Objects as State
React state, unlike class component state, does not automatically merge update objects. You must manually merge them.

```tsx
const [form, setForm] = useState({ name: "Alice", age: 25 });

// Correct: Copy old fields first
setForm(prev => ({ ...prev, age: 26 }));
```

## Troubleshooting
- **My state isn't updating immediately**: `setState` is asynchronous (batched). If you read `state` immediately after setting it, you will see the *old* value. Use `useEffect` or the `setState` function updater if you need to rely on the new value logic.
- **Too many re-renders**: Ensure you are not calling `setState` directly in the component body (it must be in an event handler or Effect).
