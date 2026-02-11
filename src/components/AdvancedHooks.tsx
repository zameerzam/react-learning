import OptimisticDemo from './advanced/OptimisticDemo';
import ConcurrencyDemo from './advanced/ConcurrencyDemo';
import SuspenseDemo from './advanced/SuspenseDemo';

export default function AdvancedHooks() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4">Advanced & Concurrent Hooks</h2>
            <OptimisticDemo />
            <ConcurrencyDemo />
            <SuspenseDemo />
        </div>
    );
}
