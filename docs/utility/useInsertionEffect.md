# useInsertionEffect

`useInsertionEffect` is a version of `useEffect` that fires **before** any DOM mutations.

## Syntax
```tsx
useInsertionEffect(setup, dependencies?);
```

## Use Case: CSS-in-JS Libraries
This Hook is intended for library authors (like styled-components or emotion). It allows inserting global DOM nodes (like `<style>` tags) before React calculates layout. 
**You likely do not need this in application code.**

```tsx
// Inside a CSS-in-JS library
function useCSS(rule) {
  useInsertionEffect(() => {
    // Inject <style> tag here
    if (!isInserted.has(rule)) {
      isInserted.add(rule);
      document.head.appendChild(createStyleTag(rule));
    }
  });
  return rule;
}
```
