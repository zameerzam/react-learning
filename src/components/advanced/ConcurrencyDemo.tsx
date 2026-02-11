import { useState, useTransition, useDeferredValue, memo } from 'react';

// Slow component to simulate heavy rendering
const SlowList = memo(({ text }: { text: string }) => {
    const items = [];
    // Simulating heavy work
    for (let i = 0; i < 500; i++) {
        items.push(<div key={i} className="text-xs text-gray-400">Result matching "{text}" #{i}</div>);
    }
    return <div className="mt-2 max-h-32 overflow-auto border p-2">{items}</div>;
});

export default function ConcurrencyDemo() {
    const [input, setInput] = useState('');
    const [listInput, setListInput] = useState('');

    // useTransition
    const [isPending, startTransition] = useTransition();

    // useDeferredValue
    const deferredInput = useDeferredValue(input);

    function handleTransitionChange(e: React.ChangeEvent<HTMLInputElement>) {
        const val = e.target.value;
        setInput(val);
        // Mark state update as low priority
        startTransition(() => {
            setListInput(val);
        });
    }

    return (
        <div className="p-4 border rounded-lg bg-white shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <h3 className="font-bold mb-2">2. useTransition</h3>
                <p className="text-sm text-gray-600 mb-2">Keeps input responsive while updating slow list.</p>
                <input
                    value={input}
                    onChange={handleTransitionChange}
                    className="border p-2 rounded w-full"
                    placeholder="Type fast..."
                />

                <div className="mt-2 text-sm">
                    {isPending ? <span className="text-orange-500">Rendering Slow List...</span> : <span>Ready</span>}
                </div>
                {listInput && <SlowList text={listInput} />}
            </div>

            <div>
                <h3 className="font-bold mb-2">3. useDeferredValue</h3>
                <p className="text-sm text-gray-600 mb-2">Defers updating the value until more urgent updates are done.</p>
                <div className="p-2 border rounded bg-gray-50">
                    <p className="font-semibold">Deferred Value:</p>
                    <p className={`transition-opacity ${input !== deferredInput ? 'opacity-50' : 'opacity-100'}`}>
                        {deferredInput || '...'}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                        Real Input: {input}
                    </p>
                </div>
            </div>
        </div>
    );
}
