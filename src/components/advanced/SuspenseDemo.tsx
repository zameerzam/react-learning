import { use, Suspense } from 'react';

// Simulate data fetching
// Note: In real apps, you'd cache this promise!
const dataPromise = new Promise<{ id: number; title: string }[]>((resolve) => {
    setTimeout(() => {
        resolve([
            { id: 1, title: 'Learn React 19' },
            { id: 2, title: 'Master Hooks' },
            { id: 3, title: 'Build Cool Stuff' },
        ]);
    }, 2000);
});

function DataList({ dataPromise }: { dataPromise: Promise<any> }) {
    // Unwraps the promise. Suspends if pending.
    const items = use(dataPromise);

    return (
        <ul className="list-disc pl-5 space-y-1">
            {items.map((item: any) => (
                <li key={item.id} className="text-gray-800">{item.title}</li>
            ))}
        </ul>
    );
}

export default function SuspenseDemo() {
    return (
        <div className="p-4 border rounded-lg bg-white shadow-sm">
            <h3 className="font-bold mb-2">4. use(Promise) & Suspense</h3>
            <p className="text-sm text-gray-600 mb-4">
                Fetching data using a promise passed directly to `use`. No useEffect needed!
            </p>

            <Suspense fallback={<div className="animate-pulse bg-gray-200 h-20 rounded p-4 text-gray-500">Loading Data...</div>}>
                <DataList dataPromise={dataPromise} />
            </Suspense>
        </div>
    );
}
