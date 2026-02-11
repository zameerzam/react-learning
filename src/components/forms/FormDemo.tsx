import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

// 1. Define the Action
// This mimics a server action or async API call
async function updateNameAction(_prevState: string | null, formData: FormData): Promise<string | null> {
    const name = formData.get('name') as string;

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!name.trim()) {
        return "Error: Name cannot be empty";
    }

    return `Success: Updated name to "${name}"`;
}

// 2. Button Component using useFormStatus
// Must be rendered INSIDE the form to access status
function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className={`px-4 py-2 rounded font-medium text-white transition-all ${pending ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
                }`}
        >
            {pending ? 'Updating...' : 'Update Name'}
        </button>
    );
}

export default function FormDemo() {
    // 3. Initialize useActionState
    // [state, action, isPending] = useActionState(fn, initialState, permalink?)
    const [state, action, isPending] = useActionState(updateNameAction, null);

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">Mock Profile Form</h3>
            <p className="mb-4 text-gray-600">
                Uses <code>useActionState</code> for state management and <code>useFormStatus</code> for UI feedback.
            </p>

            <form action={action} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-green-500 focus:border-green-500"
                    />
                </div>

                <SubmitButton />

                {/* Displaying State */}
                {state && (
                    <div className={`mt-4 p-3 rounded text-sm ${state.startsWith('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
                        }`}>
                        {state}
                    </div>
                )}
            </form>

            <p className="text-xs text-gray-400 mt-4">
                Note: <code>isPending</code> from useActionState is also available: {isPending ? 'True' : 'False'}
            </p>
        </div>
    );
}
