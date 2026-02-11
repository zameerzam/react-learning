# React Hooks Learning Guide

Welcome to the React Hooks learning repository! This project contains examples and documentation for various React hooks, organized by category to help you master React's powerful features.

## 📚 Documentation Navigation

Explore the documentation for each hook category below:

### 🔹 Basic Hooks
Fundamental hooks for managing state and side effects in functional components.
- [**use**](./docs/basic/use.md) - A versatile hook for reading resources (promises, context).
- [**useState**](./docs/basic/useState.md) - Add state variables to your components.
- [**useEffect**](./docs/basic/useEffect.md) - Synchronize components with external systems.
- [**useReducer**](./docs/basic/useReducer.md) - Manage complex state logic with a reducer function.
- [**useRef**](./docs/basic/useRef.md) - Reference values that aren't needed for rendering.

### 📝 Form Hooks
Specialized hooks for managing form state and status.
- [**useActionState**](./docs/forms/useActionState.md) - Update state based on the result of a form action.
- [**useFormStatus**](./docs/forms/useFormStatus.md) - Provide status information of the last form submission.

### ⚡ Performance Hooks
Hooks designed to optimize rendering performance and user experience.
- [**useCallback**](./docs/performance/useCallback.md) - Cache a function definition between re-renders.
- [**useMemo**](./docs/performance/useMemo.md) - Cache the result of a calculation between re-renders.
- [**useDeferredValue**](./docs/performance/useDeferredValue.md) - Defer updating a part of the UI.
- [**useTransition**](./docs/performance/useTransition.md) - Update the state without blocking the UI.

### 🚀 Advanced Hooks
Powerful hooks for handling optimistic UI and asynchronous operations.
- [**useOptimistic**](./docs/advanced/useOptimistic.md) - Optimistically update the UI while an async action is pending.
- [**usePromise**](./docs/advanced/usePromise.md) - (Custom/New) Patterns for handling promises in components.

### 🛠 Utility Hooks
Helper hooks for specific implementation details and library authors.
- [**useId**](./docs/utility/useId.md) - Generate unique IDs for accessibility attributes.
- [**useDebugValue**](./docs/utility/useDebugValue.md) - Add a label to custom hooks in React DevTools.
- [**useLayoutEffect**](./docs/utility/useLayoutEffect.md) - Fire before the browser repaints the screen.
- [**useInsertionEffect**](./docs/utility/useInsertionEffect.md) - Fire before any DOM mutations (for CSS-in-JS libraries).
- [**useImperativeHandle**](./docs/utility/useImperativeHandle.md) - Customize the instance value exposed to parent components.
- [**useSyncExternalStore**](./docs/utility/useSyncExternalStore.md) - Subscribe to an external store.

### 🎤 Presentation
- [**Presentation Outline**](./docs/presentation.md)

---

## 🏗 Project Structure

- **`docs/`**: Markdown documentation for each hook.
- **`src/components/`**: React component examples corresponding to the documentation.
  - `src/components/basic/`
  - `src/components/forms/`
  - `src/components/performance/`
  - `src/components/advanced/`
  - `src/components/utility/`

## 🚀 Getting Started

To run the project locally and interact with the examples:

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```
