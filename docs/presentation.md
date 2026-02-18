# React 19 Hooks: A Modern Deep Dive
**Presenter**: Zameer

---

````carousel
# 👋 Welcome to React 19
## Validating the Future of React

**Goal**: Master the new primitives and hooks that power modern React applications.

### Agenda
1.  **Refreshed Basics**: `use` for Context & Promises.
2.  **Modern Forms**: `useActionState` & `useFormStatus`.
3.  **Performance**: `useTransition` & `useDeferredValue`.
4.  **Optimistic UI**: `useOptimistic`.

> "React 19 makes complex patterns like race conditions, optimistic updates, and form handling **native**."

<!-- slide -->

# 1. The `use` Hook
## "Conditional Context & Promise Unwrapping"

### The Problem
`useContext` must be at the top level. You can't use it inside loops or `if` statements.

### The Solution: `use(Context)`
You can now read context *anywhere* in your component (except inside other hooks).

```mermaid
graph TD
    A[Component Render] --> B{Condition Met?}
    B -- Yes --> C[use ThemeContext]
    B -- No --> D[Render Default]
    C --> E[Return UI]
    D --> E
```

### Code Example
```tsx
import { use } from 'react';
import { ThemeContext } from './ThemeContext';

function ThemedButton({ showTheme }: { showTheme: boolean }) {
  if (showTheme) {
    // ✅ Valid in React 19!
    const theme = use(ThemeContext);
    return <button className={theme}>I'm styled!</button>;
  }
  return <button>I'm plain.</button>;
}
```

<!-- slide -->

# 2. Modern Forms: `useActionState`
## "Managing Async Form Logic Natively"

### The Workflow
No more `onSubmit`, `useState` for loading, `useState` for error...

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Submitting : Action Triggered
    Submitting --> Success : Server Responds OK
    Submitting --> Error : Server Responds Error
    Success --> Idle : Reset
    Error --> Idle : Retry
```

### Code Example
```tsx
import { useActionState } from 'react';

// 1. Define the action (can be a Server Action)
async function updateName(prevState, formData) {
  const name = formData.get('name');
  if (!name) return { error: 'Name required' };
  await new Promise(r => setTimeout(r, 1000)); // Simulate API
  return { success: `Updated to ${name}!` };
}

function ProfileForm() {
  // 2. Hook into the action state
  const [state, formAction, isPending] = useActionState(updateName, null);

  return (
    <form action={formAction}>
      <input name="name" />
      <button disabled={isPending}>
        {isPending ? 'Updating...' : 'Update'}
      </button>
      {state?.error && <p className="error">{state.error}</p>}
      {state?.success && <p className="success">{state.success}</p>}
    </form>
  );
}
```

<!-- slide -->

# 3. Form Status: `useFormStatus`
## "Stop Prop Drilling 'isLoading'"

### The Problem
A `<SubmitButton>` deep in the tree needs to know if the parent `<form>` is submitting.

### The Solution
`useFormStatus` lets children hook into the parent form's state automatically.

```mermaid
graph TD
    Form[Parent Form] -- Context Magic --> Button[Child Button]
    Form -- "Submitting..." --> Button
    Button -- "Disable self" --> Button
```

### Code Example
```tsx
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  // ⚡️ Automatically reads status from the closest parent <form>
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save Changes'}
    </button>
  );
}
```

<!-- slide -->

# 4. Performance: `useTransition`
## "Non-Blocking UI Updates"

### The Concept
Mark state updates as "non-urgent" (transitions) to keep the UI responsive.

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant React

    User->>UI: Types into search "a"
    UI->>React: startTransition(() => setQuery("a"))
    React-->>UI: Keep old UI interactive (Input remains responsive)
    React->>React: Render Expensive List (Background)
    React-->>UI: Commit new List
```

### Code Example
```tsx
import { useState, useTransition } from 'react';

function SearchResults() {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    // ⚡️ Urgent update: Input field
    const value = e.target.value;
    
    // 🐢 Non-urgent update: The list filter
    startTransition(() => {
      setQuery(value);
    });
  }

  return (
    <div>
      <input onChange={handleChange} />
      {isPending && <span>Loading results...</span>}
      <ExpensiveList query={query} />
    </div>
  );
}
```

<!-- slide -->

# 5. Optimistic UI: `useOptimistic`
## "Instant Feedback Patterns"

### The Flow
Show the result *before* the server confirms it. If it fails, React rolls it back automatically.

```mermaid
journey
    title Optimistic Update Flow
    section User Action
      User clicks Send: 5: User
    section Optimistic Update
      UI adds message (Grey): 5: React
    section Server Request
      Send to API: 3: Network
    section Server Response
      API returns OK: 5: Network
      UI confirms message (Black): 5: React
```

### Code Example
```tsx
import { useOptimistic, useState } from 'react';

function ChatApp({ sendMessage }) {
  const [messages, setMessages] = useState([]);
  
  // 1. Setup optimistic state
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage) => [...state, { text: newMessage, sending: true }]
  );

  async function formAction(formData) {
    const text = formData.get('message');
    
    // 2. Show it instantly!
    addOptimisticMessage(text);
    
    // 3. Perform actual request
    const sentMessage = await sendMessage(text);
    setMessages(prev => [...prev, sentMessage]);
  }

  return (
    <form action={formAction}>
      {optimisticMessages.map((msg, index) => (
        <div key={index} style={{ opacity: msg.sending ? 0.5 : 1 }}>
          {msg.text} {msg.sending && '(Sending...)'}
        </div>
      ))}
      <input name="message" />
    </form>
  );
}
```

<!-- slide -->

# 🎓 Summary & Next Steps

### Recap
1.  **`use`**: Conditional Context & Promise unwrapping.
2.  **`useActionState`**: Simplify form submissions and loading states.
3.  **`useFormStatus`**: Share form state without props.
4.  **`useTransition`**: Keep the UI responsive during heavy updates.
5.  **`useOptimistic`**: Make your app feel instant.

### 🚀 Your Challenge
> Take the "Todo List" app and add **Optimistic Updates** to the "Delete" button. It should disappear immediately!

**Thank You!**
*Presention generated by Zameer's AI Assistant*
````
