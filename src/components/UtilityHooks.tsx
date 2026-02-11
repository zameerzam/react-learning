import LayoutEffectDemo from './utility/LayoutEffectDemo';
import ImperativeHandleDemo from './utility/ImperativeHandleDemo';
import ExternalStoreIdDemo from './utility/ExternalStoreIdDemo';

export default function UtilityHooks() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4">Utility & Other Hooks</h2>
            <LayoutEffectDemo />
            <ImperativeHandleDemo />
            <ExternalStoreIdDemo />
        </div>
    );
}
