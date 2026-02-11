import { useState, useMemo, useCallback, memo } from 'react';

// Memoized Child
const ExpensiveChild = memo(({ calculate, label }: { calculate: () => number, label: string }) => {
    console.log(`Rendering ${label}`);
    return (
        <div className="p-2 border rounded bg-gray-50 text-xs">
            {label}: {calculate()}
        </div>
    );
});

export default function MemoCallbackDemo() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");
    const [theme, setTheme] = useState("light");

    // 1. useMemo: Cache expensive calculation
    const expensiveValue = useMemo(() => {
        let total = 0;
        for (let i = 0; i < 1e5; i++) total += count;
        return total;
    }, [count]);

    // 2. useCallback: Cache function reference
    const calculateValue = useCallback(() => {
        return count * 2;
    }, [count]);

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">1. useMemo & useCallback</h3>

            <div className="flex gap-4 mb-4">
                <button
                    onClick={() => setCount(c => c + 1)}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded"
                >
                    Count: {count}
                </button>
                <button
                    onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded"
                >
                    Toggle Theme ({theme})
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <h4 className="font-semibold text-sm mb-1">Expensive Value (useMemo)</h4>
                    <p className="text-gray-600 font-mono">{expensiveValue}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-sm mb-1">Child Component</h4>
                    {/* Pass useCallback function to memoized child */}
                    <ExpensiveChild calculate={calculateValue} label="Callback Child" />
                </div>
            </div>

            <div className="mt-4">
                <input
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Typing here won't re-render Child..."
                    className="w-full border p-2 rounded"
                />
            </div>
        </div>
    );
}
