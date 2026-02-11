import { useReducer } from 'react';

type State = { count: number; history: string[] };
type Action =
    | { type: 'increment' }
    | { type: 'decrement' }
    | { type: 'reset' };

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'increment':
            return {
                count: state.count + 1,
                history: [...state.history, 'Incremented']
            };
        case 'decrement':
            return {
                count: state.count - 1,
                history: [...state.history, 'Decremented']
            };
        case 'reset':
            return { count: 0, history: [] };
        default:
            return state;
    }
}

export default function ReducerDemo() {
    const [state, dispatch] = useReducer(reducer, { count: 0, history: [] });

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white mt-4">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">5. useReducer</h3>
            <p className="mb-4 text-gray-600">
                Managing complex state logic with a reducer function.
            </p>

            <div className="flex gap-2 mb-4">
                <button
                    onClick={() => dispatch({ type: 'decrement' })}
                    className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                >
                    -
                </button>
                <span className="font-bold text-xl w-8 text-center">{state.count}</span>
                <button
                    onClick={() => dispatch({ type: 'increment' })}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
                >
                    +
                </button>
                <button
                    onClick={() => dispatch({ type: 'reset' })}
                    className="ml-auto px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300"
                >
                    Reset
                </button>
            </div>

            <div className="bg-gray-50 p-2 rounded text-xs text-gray-500 max-h-20 overflow-auto">
                <strong>History:</strong> {state.history.join(' → ')}
            </div>
        </div>
    );
}
