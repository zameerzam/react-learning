---
marp: true
theme: default
class: lead
paginate: true
backgroundColor: #fff
backgroundImage: url('https://marp.app/assets/hero-background.svg')
---

# React Basics: The Evolution
**From Classes to Hooks**
*Presenter: Zameer*

---

# 1. The Class Era
## "Boilerplate & Binding"

### The Old Way
We used `class` components extending `React.Component`. State was initialized in the `constructor`, and methods had to be bound to `this`.

```javascript
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return <button onClick={this.handleClick}>{this.state.count}</button>;
  }
}
```

---

# 2. The Problems with Classes
## "Logic Splitting & Wrapper Hell"

1.  **Huge Components**: Logic for one feature (e.g., fetching data) was split across `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`.
2.  **Confusing `this`**: Binding methods was tedious and error-prone.
3.  **Wrapper Hell**: HOCs and Render Props made the component tree deeply nested.

```mermaid
graph TD
    subgraph Class Component
    A[componentDidMount: Subscribe] --> B[componentWillUnmount: Unsubscribe]
    C[componentDidUpdate: Re-subscribe if ID changes]
    end
    style A fill:#f9f,stroke:#333
    style B fill:#f9f,stroke:#333
    style C fill:#f9f,stroke:#333
    D[Logic is split everywhere!]
```

---

# 3. Enter Hooks (React 16.8)
## "Functions & Co-location"

Hooks let you use state and other React features without writing a class.

### `useState` vs `this.state`

**Class**:
```javascript
this.state = { count: 0 };
this.setState({ count: 1 });
```

**Hook**:
```javascript
const [count, setCount] = useState(0);
setCount(1);
```

```mermaid
graph LR
    A[Function Component] --> B{useState Hook}
    B -- Initial Render --> C[Returns 0]
    B -- Re-render --> D[Returns Current State]
    E[setCount] --> F[Triggers Re-render]
```

---

# 4. `useEffect`: The Lifecycle Replacement
## "One Hook to Rule Them All"

`useEffect` combines `DidMount`, `DidUpdate`, and `WillUnmount`.

### Example: Document Title
**Class**:
```javascript
componentDidMount() { document.title = this.state.count; }
componentDidUpdate() { document.title = this.state.count; }
```

**Hook**:
```javascript
useEffect(() => {
  document.title = count;
}, [count]); // Runs only when count changes
```

---

# 5. `useContext`: Avoiding Prop Drilling
## "Consume Context Anywhere"

**Class (The Old Wrapper Way)**:
```javascript
<ThemeContext.Consumer>
  {theme => <Button theme={theme} />}
</ThemeContext.Consumer>
```

**Hook**:
```javascript
const theme = useContext(ThemeContext);
return <Button theme={theme} />;
```

```mermaid
graph TD
    A[Provider: Value='Dark'] --> B[Component A]
    B --> C[Component B]
    C --> D[Component C: useContext]
    A -.-> D
```

---

# 6. `useRef`: Mutable Values
## "Accessing the DOM & Preserving Data"

`useRef` creates a mutable object that persists for the full lifetime of the component. It doesn't trigger re-renders.

```javascript
const inputRef = useRef(null);

function focusInput() {
  inputRef.current.focus();
}

return <input ref={inputRef} />;
```

```mermaid
graph LR
    A[Render 1] -- ref.current = DOM Node --> B[Ref Value Persists]
    C[Render 2] -- Read ref.current --> B
    D[Render 3] -- Read ref.current --> B
```

---

# 7. Performance Hooks
## "Memoization for Optimization"

### `useMemo`
Memoize a **value**. Re-calculates only if dependencies change.
```javascript
const expensiveValue = useMemo(() => compute(a, b), [a, b]);
```

### `useCallback`
Memoize a **function instance**. Useful when passing callbacks to optimized child components.
```javascript
const handleClick = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

---

# 8. Comparison Summary

| Feature | Class Component | Functional Component with Hooks |
| :--- | :--- | :--- |
| **State** | `this.state` / `this.setState` | `useState`, `useReducer` |
| **Lifecycle** | `componentDidMount`, etc. | `useEffect` |
| **Context** | `static contextType` / `Consumer` | `useContext` |
| **Refs** | `createRef` | `useRef` |
| **Logic Sharing** | Mixins (Deprecated), HOCs, Render Props | **Custom Hooks** |

> **"Hooks allow you to reuse stateful logic without changing your component hierarchy."**

---

# 🚀 Next Steps

1.  **Refactor**: Try converting a simple Class component to a Functional component.
2.  **Custom Hooks**: Extract shared logic (e.g., data fetching) into a `useFetch` hook.

**Thank You!**
