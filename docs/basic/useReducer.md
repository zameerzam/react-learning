# useReducer

`useReducer` is a Hook that lets you manage complex state logic. It is an alternative to `useState` and is often preferred when the next state depends on the previous one or when state logic is complex.

## Syntax
```tsx
const [state, dispatch] = useReducer(reducer, initialArg, init?);
```

### Parameters
- **`reducer`**: A pure function `(state, action) => newState`.
- **`initialArg`**: The initial state.
- **`init`** (optional): A function to return the initial state. If passed, the initial state is set to `init(initialArg)`.

## When to use?
- When you have many state updates spread across event handlers.
- When state updates depend on complex logic.
- When you want to separate state logic from the component rendering logic.

## Logic Flow
1. **Define Action Types**: Usually a discriminated union.
2. **Dispatch**: Call `dispatch({ type: '...' })` from your component.
3. **Reducer**: React calls your reducer with current state and the action to compute the next state.

## Example
```tsx
type Action = { type: 'increment' } | { type: 'decrement' };

function reducer(state: number, action: Action) {
  if (action.type === 'increment') return state + 1;
  if (action.type === 'decrement') return state - 1;
  return state;
}

function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);
  
  return (
    <button onClick={() => dispatch({ type: 'increment' })}>+</button>
  )
}
```
