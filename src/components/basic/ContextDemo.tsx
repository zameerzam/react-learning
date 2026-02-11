import { createContext, use, useState, type ReactNode } from 'react';

// 1. Create Context
const ThemeContext = createContext<'light' | 'dark'>('light');

// 2. Provider Component
export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    return (
        <ThemeContext.Provider value={theme}>
            <div className={`p-4 rounded-lg border transition-colors ${theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-800 border-gray-700 text-white'
                }`}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">3. The `use` API (Context)</h3>
                    <button
                        onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
                        className="text-xs px-2 py-1 bg-gray-200 text-black rounded"
                    >
                        Toggle Theme
                    </button>
                </div>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

function ThemedMessage() {
    // 3. Consume Context using `use` instead of `useContext`
    const theme = use(ThemeContext);

    return (
        <p className={theme === 'light' ? 'text-gray-600' : 'text-gray-300'}>
            Current theme is <strong>{theme}</strong>. Using <code>use(Context)</code> reads the value!
        </p>
    );
}

export default function ContextDemo() {
    return (
        <ThemeProvider>
            <ThemedMessage />
        </ThemeProvider>
    );
}
