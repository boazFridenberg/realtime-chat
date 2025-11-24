import React, { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import Sidebar from "./Sidebar";

type Message = {
    _id?: string;
    room: string;
    sender: string;
    text: string;
    createdAt: string | Date;
};

export default function ChatLayout({
    username,
    room,
    onLeave,
}: {
    username: string;
    room: string;
    onLeave: () => void;
}) {
    const [messages, setMessages] = useState<Message[]>([]);
    const socketRef = useRef<Socket>();

    useEffect(() => {
        const apiBase = import.meta.env.VITE_API_BASE || "http://localhost:4000";

        if (!socketRef.current) {
            const s = io(apiBase, { transports: ["websocket"] });
            socketRef.current = s;

            s.emit("joinRoom", { room, username });

            s.on("history", (history: Message[]) => {
                setMessages(history.map((m) => ({ ...m, createdAt: new Date(m.createdAt) })));
            });

            s.on("message", (msg: Message) => {
                setMessages((prev) => [...prev, { ...msg, createdAt: new Date(msg.createdAt) }]);
            });

            s.on("systemMessage", (sys) => {
                setMessages((prev) => [
                    ...prev,
                    {
                        _id: `sys-${Date.now()}`,
                        room,
                        sender: "system",
                        text: sys.text,
                        createdAt: new Date(sys.createdAt),
                    },
                ]);
            });
        }

        return () => {
            if (socketRef.current) {
                socketRef.current.emit("leaveRoom", { room, username });
                socketRef.current.disconnect();
                socketRef.current = undefined;
            }
        };
    }, [room, username]);

    const send = (text: string) => {
        if (!socketRef.current || !text.trim()) return;
        socketRef.current.emit("chatMessage", {
            room,
            sender: username,
            text,
        });
    };

    return (
        <div className="w-full max-w-4xl h-[80vh] bg-white rounded-2xl shadow-lg grid grid-cols-4 overflow-hidden">

            <div className="col-span-1 border-r overflow-y-auto">
                <Sidebar room={room} username={username} onLeave={onLeave} />
            </div>

            <div className="col-span-3 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto p-6 min-h-0">
                    <MessageList messages={messages} me={username} />
                </div>

                <div className="p-4 border-t flex-shrink-0 bg-white">
                    <MessageInput onSend={send} />
                </div>
            </div>

        </div>
    );
}
