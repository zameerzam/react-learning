# useTransition

`useTransition` allows you to mark a state update as a **transition** (non-urgent). This keeps the UI responsive during heavy re-renders.

## Syntax
```tsx
const [isPending, startTransition] = useTransition();
```

## How it works
Updates wrapped in `startTransition` are interrupted if the user interacts (e.g. types in an input). The "high priority" interactions happen immediately, while the transition update runs in the background.

## Usage

### 1. Tab Switching
```tsx
function TabContainer() {
  const [isPending, startTransition] = useTransition();
  const [tab, setTab] = useState('about');

  function selectTab(nextTab) {
    startTransition(() => {
      setTab(nextTab);
    });
  }

  return (
    <>
      <button onClick={() => selectTab('posts')}>Posts</button>
      {isPending && <Spinner />}
      <TabContent tab={tab} />
    </>
  );
}
```

## Differences from `setTimeout`
- `setTimeout` just delays the start. It still blocks the UI once it starts running.
- `useTransition` yields to the browser event loop, keeping the app interactive *while* rendering.
