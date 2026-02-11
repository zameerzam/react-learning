import { useRef } from 'react';

// Child component - No forwardRef needed!
function CustomInput({ placeholder, ref }: { placeholder: string, ref: React.RefObject<HTMLInputElement | null> }) {
    return (
        <input
            ref={ref}
            placeholder={placeholder}
            className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none"
        />
    );
}

export default function RefDemo() {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFocus = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white mt-4">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">4. New `ref` Prop</h3>
            <p className="mb-4 text-gray-600">
                In React 19, functional components handle <code>ref</code> as a generic prop.
                No more <code>forwardRef</code>!
            </p>
            <div className="flex gap-2">
                <CustomInput ref={inputRef} placeholder="Type something..." />
                <button
                    onClick={handleFocus}
                    className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 font-medium shrink-0"
                >
                    Focus Input
                </button>
            </div>
        </div>
    );
}
