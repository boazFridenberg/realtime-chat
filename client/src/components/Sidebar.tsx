import React from "react";

export default function Sidebar({ room, username, onLeave }: { room: string; username: string; onLeave: () => void }) {
    return (
        <div className="p-4 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {username[0]?.toUpperCase() || "U"}
                </div>
                <div>
                    <div className="font-semibold">{username}</div>
                    <div className="text-sm text-slate-500">{room}</div>
                </div>
            </div>
            <div className="flex-1">
                <div className="text-sm text-slate-400 mb-2">Active</div>
                <div className="space-y-2">
                    <h2 className="text-lg font-bold mb-4 text-slate-700">
                        Welcome to the chat that development by Boaz©️
                    </h2>
                </div>
            </div>
            <div>
                <button className="w-full p-2 rounded-lg bg-red-500 text-white" onClick={onLeave}>
                    Leave
                </button>
            </div>
        </div>
    );
}
