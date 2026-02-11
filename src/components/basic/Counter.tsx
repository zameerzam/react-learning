import { useState, useEffect } from 'react';

export default function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count: ${count}`;
        return () => {
            document.title = 'React 19 Hooks';
        };
    }, [count]);

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">1. useState & useEffect</h3>
            <p className="mb-4 text-gray-600">Standard hooks haven't changed much, but are the foundation.</p>
            <div className="flex items-center space-x-4">
                <button
                    onClick={() => setCount(c => c - 1)}
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                >
                    -
                </button>
                <span className="text-xl font-bold w-12 text-center">{count}</span>
                <button
                    onClick={() => setCount(c => c + 1)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                >
                    +
                </button>
            </div>
        </div>
    );
}
