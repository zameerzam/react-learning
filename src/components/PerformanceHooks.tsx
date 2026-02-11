import MemoCallbackDemo from './performance/MemoCallbackDemo';
// We can also re-export or move Concurrency demos here if desired, 
// but user accepted the plan to keep them in "Advanced" too.
// For "Performance" tab, let's keep it focused on caching optimizations.

export default function PerformanceHooks() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4">Performance Hooks</h2>
            <MemoCallbackDemo />
            <div className="p-4 bg-blue-50 text-blue-800 rounded-lg">
                <p className="text-sm">
                    <strong>Note:</strong> <code>useTransition</code> and <code>useDeferredValue</code> are also performance hooks.
                    Check the <strong>Advanced</strong> tab for those!
                </p>
            </div>
        </div>
    );
}
