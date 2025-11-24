import React, { useState } from "react";
import ChatLayout from "./components/ChatLayout";

export default function App() {
    const [username, setUsername] = useState("");
    const [room, setRoom] = useState("general");
    const [joined, setJoined] = useState(false);

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            {!joined ? (
                <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
                    <h1 className="text-2xl font-semibold mb-4">Realtime Chat</h1>
                    <label className="block text-sm mb-2">Display name</label>
                    <input className="w-full p-3 rounded-lg border" value={username} onChange={(e) => setUsername(e.target.value)} />
                    <label className="block text-sm mt-4 mb-2">Room</label>
                    <input className="w-full p-3 rounded-lg border" value={room} onChange={(e) => setRoom(e.target.value)} />
                    <button className="mt-6 w-full bg-indigo-600 text-white p-3 rounded-lg font-medium" onClick={() => { if (username.trim()) setJoined(true); }}>
                        Join
                    </button>
                </div>
            ) : (
                <ChatLayout username={username} room={room} onLeave={() => setJoined(false)} />
            )}
        </div>
    );
}
