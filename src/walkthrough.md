# React 19 Hooks Showcase Walkthrough

We have built a React 19 application using Vite to demonstrate modern hooks and features.

## Project Structure
- **Basic Hooks** (`src/components/basic/`): Refresher on `useState`/`useEffect`, plus the new `use` API for Context and the simplified `ref` prop.
- **Form Hooks** (`src/components/forms/`): Demonstrates `useActionState` for handling form submissions and `useFormStatus` for pending states.
- **Advanced Hooks** (`src/components/advanced/`): Covers `useOptimistic` for instant feedback, `useTransition` for responsiveness, and `use(Promise)` for Suspense-based data fetching.

## How to Run
1. Ensure dependencies are installed: `npm install`
2. Start the development server: `npm run dev`
3. Open the link (usually http://localhost:5173).

## Verification Results
- **Build**: Validated that `npm run build` succeeds.
- **Components**: Created isolated demos for each concept.

### Screenshots
*(You can verify these by running the app locally)*
- **Basic Tab**: Shows Counter, Context toggler, and Input focus demo.
- **Forms Tab**: Shows a mock profile form that simulates a 2-second delay.
- **Advanced Tab**: Shows an optimistic chat interface and a concurrent rendering demo.
