---
marp: true
theme: default
class: lead
paginate: true
backgroundColor: #fff
backgroundImage: url('https://marp.app/assets/hero-background.svg')
---

# React 19 Hooks: A Modern Deep Dive
**Presenter**: Zameer

---

## 👋 Welcome to React 19
### Validating the Future of React

**Goal**: Master the new primitives and hooks that power modern React applications.

**Agenda**:
1.  **Refreshed Basics**: `use` for Context & Promises.
2.  **Modern Forms**: `useActionState` & `useFormStatus`.
3.  **Performance**: `useTransition` & `useDeferredValue`.
4.  **Optimistic UI**: `useOptimistic`.

> "React 19 makes complex patterns like race conditions, optimistic updates, and form handling **native**."

---

# 1. The `use` Hook
## "Conditional Context & Promise Unwrapping"

### The Problem
`useContext` must be at the top level. You can't use it inside loops or `if` statements.

### The Solution: `use(Context)`
You can now read context *anywhere* in your component (except inside other hooks).

---

### `use(Context)` Example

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

---

# 2. Modern Forms: `useActionState`
## "Managing Async Form Logic Natively"

### The Workflow
No more `onSubmit`, `useState` for loading, `useState` for error...

1.  **Idle** -> Action Triggered
2.  **Submitting** -> Server Responds
3.  **Success / Error**

---

### `useActionState` Example

```tsx
import { useActionState } from 'react';

async function updateName(prevState, formData) {
  const name = formData.get('name');
  if (!name) return { error: 'Name required' };
  await new Promise(r => setTimeout(r, 1000));
  return { success: `Updated to ${name}!` };
}

function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateName, null);

  return (
    <form action={formAction}>
      <input name="name" />
      <button disabled={isPending}>
        {isPending ? 'Updating...' : 'Update'}
      </button>
      {state?.error && <p className="error">{state.error}</p>}
    </form>
  );
}
```

---

# 3. Form Status: `useFormStatus`
## "Stop Prop Drilling 'isLoading'"

### The Problem
A `<SubmitButton>` deep in the tree needs to know if the parent `<form>` is submitting.

### The Solution
`useFormStatus` lets children hook into the parent form's state automatically.

---

### `useFormStatus` Example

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

---

# 4. Performance: `useTransition`
## "Non-Blocking UI Updates"

### The Concept
Mark state updates as "non-urgent" (transitions) to keep the UI responsive.

**User Interaction** (Input) -> **Urgent Update** (React)
**Heavy Render** (List Filter) -> **Transition** (Background)

---

### `useTransition` Example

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

---

# 5. Optimistic UI: `useOptimistic`
## "Instant Feedback Patterns"

### The Flow
Show the result *before* the server confirms it. If it fails, React rolls it back automatically.

1.  **User Action**: Clicks "Send".
2.  **Optimistic UI**: Message appears instantly (grey).
3.  **Server Logic**: Request sent to API.
4.  **Confirmation**: Message turns solid black.

---

### `useOptimistic` Example

```tsx
function ChatApp({ sendMessage }) {
  const [messages, setMessages] = useState([]);
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage) => [...state, { text: newMessage, sending: true }]
  );

  async function formAction(formData) {
    const text = formData.get('message');
    addOptimisticMessage(text); // ⚡️ Instant!
    await sendMessage(text);
  }

  return (
    <form action={formAction}>
      {optimisticMessages.map((msg, index) => (
        <div key={index} style={{ opacity: msg.sending ? 0.5 : 1 }}>
          {msg.text}
        </div>
      ))}
    </form>
  );
}
```

---

# 🎓 Summary & Next Steps

### Recap
1.  **`use`**: Conditional Context & Promise unwrapping.
2.  **`useActionState`**: Simplify form submissions.
3.  **`useFormStatus`**: Share form state easily.
4.  **`useTransition`**: Keep UI responsive.
5.  **`useOptimistic`**: Instant feedback.

### 🚀 To-Do
> Build a "Todo List" with **Optimistic Updates**!

**Thank You!**
*Zameer*
