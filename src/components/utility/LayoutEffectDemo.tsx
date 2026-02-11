import { useState, useLayoutEffect, useRef } from 'react';

export default function LayoutEffectDemo() {
    const [tooltipHeight, setTooltipHeight] = useState(0);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const [show, setShow] = useState(false);

    // Runs synchronously after DOM mutation but BEFORE paint
    // Prevents flickering visual updates
    useLayoutEffect(() => {
        if (tooltipRef.current) {
            const { height } = tooltipRef.current.getBoundingClientRect();
            setTooltipHeight(height);
        }
    }, [show]);

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">1. useLayoutEffect</h3>
            <p className="mb-4 text-gray-600">
                Measures the DOM before the user sees it. Prevents flickers.
            </p>

            <button
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
                className="relative px-4 py-2 bg-gray-800 text-white rounded"
            >
                Hover Me

                {show && (
                    <div
                        ref={tooltipRef}
                        className="absolute bottom-full left-0 mb-2 p-2 bg-black text-white text-xs rounded shadow-lg w-40"
                    >
                        This is a tooltip. Its height is {Math.round(tooltipHeight)}px.
                    </div>
                )}
            </button>
        </div>
    );
}
