# use (API) - Context Usage

The `use` API is a new React 19 feature that allows you to read the value of a resource like a Promise or Context.

**Note**: This page covers **Context Usage**. See the Advanced section for Promise usage.

## Difference from `useContext`
- `useContext` must be called at the top level of your component.
- `use` can be called **conditionally** (inside `if` statements) and loops!

## Syntax
```tsx
const value = use(SomeContext);
```

## Example
```tsx
import { use } from 'react';
import { ThemeContext } from './theme';

function Button({ showTheme }) {
  if (showTheme) {
    // Valid! You couldn't do this with useContext
    const theme = use(ThemeContext);
    return <button className={theme} />;
  }
  return <button />;
}
```

## When to use?
Prefer `use(Context)` over `useContext` when you need flexibility, or simply to adopt the unified API for reading resources. `useContext` is not deprecated, but `use` is more powerful.
