import { useState, useEffect } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
    website: string;
};

export default function EffectDemo() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [id, setId] = useState(1);

    useEffect(() => {
        let ignore = false;

        async function fetchUser() {
            setLoading(true);
            setError(null); // Reset error on new fetch
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`);
                }
                const data = await response.json();
                if (!ignore) {
                    setUser(data);
                }
            } catch (err: any) {
                if (!ignore) {
                    setError(err.message);
                    setUser(null);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        fetchUser();

        return () => {
            ignore = true;
        };
    }, [id]); // Re-run when 'id' changes

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white mt-4">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">2. useEffect (Data Fetching)</h3>
            <p className="mb-4 text-gray-600">
                Fetching data with `useEffect`. Note: In React 19/Next.js, we often prefer Server Components or `use(Promise)`,
                but client-side fetching is still useful!
            </p>

            <div className="flex items-center gap-4 mb-4">
                <button
                    onClick={() => setId(prev => Math.max(1, prev - 1))}
                    disabled={id === 1}
                    className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                    Prev
                </button>
                <span className="font-medium">User ID: {id}</span>
                <button
                    onClick={() => setId(prev => prev + 1)}
                    className="px-3 py-1 bg-gray-200 rounded"
                >
                    Next
                </button>
            </div>

            {loading && <div className="text-blue-500 animate-pulse">Loading user...</div>}

            {error && <div className="text-red-500">{error}</div>}

            {user && !loading && (
                <div className="bg-gray-50 p-3 rounded text-sm">
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Website:</strong> {user.website}</p>
                </div>
            )}
        </div>
    );
}
