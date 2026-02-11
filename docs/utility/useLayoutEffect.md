# useLayoutEffect

`useLayoutEffect` is a variation of `useEffect` that fires synchronously after DOM mutations but **before** the browser repaints.

## Syntax
```tsx
useLayoutEffect(setup, dependencies?);
```

## Why use it?
- To prevent **Visual Flickers**.
- If you need to `measure` an element (e.g. `ref.current.getBoundingClientRect()`) and immediately adjust its style/position based on that measurement.

## Timing
1. React renders component.
2. React updates DOM.
3. **`useLayoutEffect` runs** (blocking paint).
4. Browser paints the screen.
5. `useEffect` runs.

## Example: Tooltip Positioning
If you position a tooltip with `useEffect`, the user might see it jump from (0,0) to the correct position. `useLayoutEffect` fixes this by calculating position before the user sees the frame.

```tsx
useLayoutEffect(() => {
  const rect = ref.current.getBoundingClientRect();
  setTooltipPosition(rect);
}, [showTooltip]);
```
