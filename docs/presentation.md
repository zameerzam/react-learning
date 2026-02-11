# React 19 Hooks Showcase
## Mastering Modern React

**Presenter**: Zameer

---

````carousel
# 👋 Welcome to React 19
## Validating the Future of React

**Goal**: Explore the new primitives and hooks that power modern React applications.

### What we'll cover:
1.  **Essentials**: Refreshed basics + New Ref & Context syntax.
2.  **Forms**: Managing async actions natively.
3.  **Performance**: Caching & Concurrency.
4.  **Advanced**: Optimistic UI & Suspense.

> "React 19 is fully compatible with existing code. New features are opt-in."

<!-- slide -->

# 🧱 Back to Basics
## Small changes, big impact.

### 1. `use(Context)`
- **Old**: `useContext` (Top-level only).
- **New**: `use(Context)` (Conditional!).
- *Example*: Read context inside an `if` statement or loop.

### 2. Refs as Props
- **Old**: `forwardRef` hell.
- **New**: `<Input ref={ref} />`. Just pass it like a prop!

<!-- slide -->

# 📝 Modern Forms
## Goodbye `onSubmit`, Hello `action`

### The Shift
Moving from manual event handlers to declarative **Actions**.

### `useActionState`
- Automatically manages:
    - **Pending State** (`isPending`)
    - **Feedback** (`state.error`, `state.success`)
    - **Code**: `const [state, action, pending] = useActionState(fn, null);`

### `useFormStatus`
- Access parent form status for loading indicators *without prop drilling*.

<!-- slide -->

# ⚡️ Performance
## Keeping it smooth.

### The Classics
- **`useMemo`**: Cache values.
- **`useCallback`**: Cache functions.

### The Modern Era
- **`useTransition`**: "This update is not urgent."
    - Keeps the UI responsive (typing) while heavy work happens (rendering list).
- **`useDeferredValue`**: "Render this part later."

<!-- slide -->

# 🚀 Advanced Features
## The "App-Like" Feel.

### Optimistic UI (`useOptimistic`)
- **Problem**: Waiting for the server feels slow.
- **Solution**: Show the result *instantly*. Revert if it fails.
- *Demo*: Chat messages appearing in grey before confirming.

### Suspense & Promises (`use`)
- Unwrap promises directly in render: `const data = use(dataPromise)`.
- Show skeletons with `<Suspense fallback={<Skeleton />}>`.

<!-- slide -->

# 🎓 Recap & Q&A

### The Big Three Shifts
1.  **Async primitives are first-class** (Actions).
2.  **Refs & Context are simplified** (`use`, ref prop).
3.  **Optimistic UI is accessible** (No more complex manual rollback logic).

### Next Steps for You
- 🛠️ **Experiment**: Try breaking the `OptimisticDemo` code.
- 🏗️ **Build**: Create a simple "Todo List" using everything we learned today.

**Thank You!**  
*Zameer*
````
