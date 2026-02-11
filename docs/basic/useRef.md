# useRef

`useRef` is a Hook that lets you reference a value that’s not needed for rendering. It returns a mutable ref object whose `.current` property is initialized to the passed argument.

## Syntax
```tsx
const ref = useRef(initialValue);
```

## Key Characteristics
1. **Mutable**: You can change `ref.current`.
2. **No Re-renders**: Changing `ref.current` does **not** trigger a component re-render.
3. **Persistence**: The value persists between renders.

## React 19 Changes
In React 19, `ref` is now just a **prop**.
- You no longer need `forwardRef` for functional components!
- You can pass `ref` as a prop just like `className` or `id`.

## Usage

### 1. Accessing DOM Elements
```tsx
// React 19: Receive ref as prop!
function MyInput({ ref }) {
    return <input ref={ref} />;
}

function Parent() {
    const inputRef = useRef<HTMLInputElement>(null);
    
    // Focus the input
    const focus = () => inputRef.current?.focus();
    
    return <MyInput ref={inputRef} />;
}
```

### 2. Storing Mutable Values (Instance Variables)
Use `useRef` to store timers, interval IDs, or previous values for comparison.
```tsx
const timerId = useRef<number>(null);

// ...
timerId.current = window.setTimeout(fn, 1000);
```

## Pitfalls
- Do **not** read or write `ref.current` during rendering. Use it in event handlers or Effects mostly.
