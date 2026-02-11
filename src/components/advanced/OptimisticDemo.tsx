import { useOptimistic, useState, useRef } from 'react';

// Mock API
async function sendMessageApi(message: string) {
    await new Promise(r => setTimeout(r, 1000));
    // Random failure to show rollback
    if (Math.random() < 0.2) throw new Error("Failed to send");
    return message;
}

type Message = { text: string; sending: boolean };

export default function OptimisticDemo() {
    const [messages, setMessages] = useState<Message[]>([]);
    const formRef = useRef<HTMLFormElement>(null);

    // [optimisticState, addOptimistic] = useOptimistic(state, updateFn)
    const [optimisticMessages, addOptimisticMessage] = useOptimistic(
        messages,
        (currentMessages, newMessage: string) => [
            ...currentMessages,
            { text: newMessage, sending: true }
        ]
    );

    async function formAction(formData: FormData) {
        const text = formData.get('message') as string;
        if (!text) return;

        // 1. Optimistic Update
        addOptimisticMessage(text);
        formRef.current?.reset();

        try {
            // 2. Actual API Call
            await sendMessageApi(text);

            // 3. Update Real State (syncing with "Server")
            setMessages(prev => [...prev, { text, sending: false }]);
        } catch (error) {
            console.error(error);
            alert("Failed to send message!");
            // No need to manually rollback, React handles it when optimistic update is discarded
        }
    }

    return (
        <div className="p-4 border rounded-lg bg-white shadow-sm">
            <h3 className="font-bold mb-2">1. useOptimistic</h3>
            <p className="text-sm text-gray-600 mb-4">Send a message. It appears instantly (greyed out) then confirms.</p>

            <ul className="space-y-2 mb-4 h-40 overflow-y-auto border p-2 rounded bg-gray-50">
                {optimisticMessages.map((msg, i) => (
                    <li key={i} className={`p-2 rounded ${msg.sending ? 'bg-gray-200 text-gray-500' : 'bg-blue-100'}`}>
                        {msg.text} {msg.sending && '(Sending...)'}
                    </li>
                ))}
                {optimisticMessages.length === 0 && <li className="text-gray-400 italic">No messages</li>}
            </ul>

            <form action={formAction} ref={formRef} className="flex gap-2">
                <input name="message" className="border p-2 rounded flex-1" placeholder="Type a message..." required />
                <button type="submit" className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700">Send</button>
            </form>
        </div>
    );
}
