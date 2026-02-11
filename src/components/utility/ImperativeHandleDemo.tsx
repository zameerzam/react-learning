import { useRef, useImperativeHandle, forwardRef, useState } from 'react';

// Custom Handle Interface
export type CustomInputHandle = {
    reset: () => void;
    pulse: () => void;
};

// Child Component
const CustomInput = forwardRef<CustomInputHandle>((_props, ref) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [pulsing, setPulsing] = useState(false);

    useImperativeHandle(ref, () => ({
        reset: () => {
            if (inputRef.current) inputRef.current.value = "";
        },
        pulse: () => {
            setPulsing(true);
            setTimeout(() => setPulsing(false), 500);
        }
    }));

    return (
        <input
            ref={inputRef}
            className={`border p-2 rounded transition-transform ${pulsing ? 'scale-105 border-blue-500' : ''}`}
            placeholder="I can be controlled externally..."
        />
    );
});

export default function ImperativeHandleDemo() {
    const ref = useRef<CustomInputHandle>(null);

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white mt-4">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">2. useImperativeHandle</h3>
            <p className="mb-4 text-gray-600">
                Customizes the instance value that is exposed to parent components when using <code>ref</code>.
            </p>

            <div className="flex gap-4 items-center">
                <CustomInput ref={ref} />
                <div className="flex gap-2">
                    <button
                        onClick={() => ref.current?.reset()}
                        className="px-3 py-1 bg-gray-200 rounded text-sm"
                    >
                        Reset
                    </button>
                    <button
                        onClick={() => ref.current?.pulse()}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm"
                    >
                        Pulse
                    </button>
                </div>
            </div>
        </div>
    );
}
