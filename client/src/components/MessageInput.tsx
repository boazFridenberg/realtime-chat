import React, { useState } from "react";

export default function MessageInput({ onSend }: { onSend: (text: string) => void }) {
    const [text, setText] = useState("");
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                if (!text.trim()) return;
                onSend(text.trim());
                setText("");
            }}
            className="flex gap-3"
        >
            <input className="flex-1 p-3 rounded-lg border" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message..." />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Send</button>
        </form>
    );
}
