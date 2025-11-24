import React, { useEffect, useRef } from "react";

type Message = {
    _id?: string;
    room: string;
    sender: string;
    text: string;
    createdAt: string | Date;
};

export default function MessageList({ messages, me }: { messages: Message[]; me: string }) {
    const bottomRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Detect if the user is near bottom
    const isNearBottom = () => {
        if (!containerRef.current) return true;
        const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
        return scrollHeight - (scrollTop + clientHeight) < 80;
    };

    useEffect(() => {
        if (isNearBottom()) {
            bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    return (
        <div ref={containerRef} className="space-y-4">
            {messages.map((m) => {
                const mine = m.sender === me;
                const ts = typeof m.createdAt === "string" ? new Date(m.createdAt) : m.createdAt;
                const time = ts instanceof Date ? ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";

                if (m.sender === "system") {
                    return (
                        <div key={m._id} className="text-center text-sm text-slate-500">
                            {m.text}
                        </div>
                    );
                }

                return (
                    <div key={m._id || Math.random()} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                        <div className={`${mine ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-800"} max-w-[70%] p-3 rounded-lg`}>
                            <div className="text-sm font-medium">{m.sender}</div>
                            <div className="mt-1 text-sm">{m.text}</div>
                            <div className="text-xs mt-2 text-right opacity-70">{time}</div>
                        </div>
                    </div>
                );
            })}

            <div ref={bottomRef} />
        </div>
    );
}
