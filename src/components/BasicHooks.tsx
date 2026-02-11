import Counter from './basic/Counter';
import ContextDemo from './basic/ContextDemo';
import RefDemo from './basic/RefDemo';
import EffectDemo from './basic/EffectDemo';
import ReducerDemo from './basic/ReducerDemo';

export default function BasicHooks() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4">Basic Hooks & New Syntax</h2>
            <Counter />
            <EffectDemo />
            <ReducerDemo />
            <ContextDemo />
            <RefDemo />
        </div>
    );
}
