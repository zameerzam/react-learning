import { useSyncExternalStore, useId } from 'react';

// Simple external store (e.g., window size)
function subscribe(callback: () => void) {
    window.addEventListener('resize', callback);
    return () => window.removeEventListener('resize', callback);
}

function getSnapshot() {
    return window.innerWidth;
}

export default function ExternalStoreIdDemo() {
    const width = useSyncExternalStore(subscribe, getSnapshot);
    const id = useId();

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white mt-4">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">3. useSyncExternalStore & useId</h3>

            <div className="space-y-4">
                <div className="p-2 bg-gray-50 rounded">
                    <h4 className="font-semibold text-sm">Window Width (useSyncExternalStore)</h4>
                    <p className="text-2xl font-mono text-blue-600">{width}px</p>
                    <p className="text-xs text-gray-500">Try resizing your window!</p>
                </div>

                <div className="p-2 bg-gray-50 rounded">
                    <h4 className="font-semibold text-sm">Unique ID (useId)</h4>
                    <div className="flex gap-2 items-center mt-1">
                        <label htmlFor={id} className="text-sm">Accessible Input:</label>
                        <input id={id} className="border p-1 rounded" placeholder="Inspect my ID" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Generated ID: {id}</p>
                </div>
            </div>
        </div>
    );
}
