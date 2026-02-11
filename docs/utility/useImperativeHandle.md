# useImperativeHandle

`useImperativeHandle` is a React Hook that lets you customize the handle exposed as a ref.

## Syntax
```tsx
useImperativeHandle(ref, createHandle, dependencies?);
```

## Use Case
By default, when you pass a ref to a child component, you get the DOM node (if attached to a DOM element) or nothing. `useImperativeHandle` allows the child to expose a custom object with specific methods.

## Example
Exposing a `focus` and `scroll` method, but hiding the underlying DOM node.

```tsx
import { forwardRef, useImperativeHandle, useRef } from 'react';

const MyInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => {
    return {
      focus() {
        inputRef.current.focus();
      },
      scrollIntoView() {
        inputRef.current.scrollIntoView();
      }
    };
  }, []); // dependencies
  
  return <input ref={inputRef} />;
});
```

**Note**: In React 19, `forwardRef` is often not needed for simple DOM forwarding, but typically still required when using `useImperativeHandle` to attach the custom handle to the ref object passed from parent.
