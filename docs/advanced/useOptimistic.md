# useOptimistic

`useOptimistic` is a React Hook that lets you optimistically update the UI.

## Syntax
```tsx
const [optimisticState, addOptimistic] = useOptimistic(state, updateFn);
```

### Parameters
- **`state`**: The current "real" state (usually from props or `useState`/Server Data).
- **`updateFn`**: Function `(currentState, optimisticValue) => newState` that merges the optimistic data.

## Usage
Use this when you fire an async action (like "Send Message") and want to show the result instantly, assuming it will succeed. React automatically switches back to the real state when the async action finishes.

```tsx
function Chat({ messages, sendMessage }) {
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage) => [...state, { text: newMessage, sending: true }]
  );

  async function formAction(formData) {
    const text = formData.get('message');
    addOptimisticMessage(text); // Show instantly
    await sendMessage(text);    // Wait for server
  }

  return (
    <form action={formAction}>
      {optimisticMessages.map(m => <div>{m.text}</div>)}
    </form>
  );
}
```
