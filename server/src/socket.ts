import { Server as IOServer } from "socket.io";
import Message from "./models/Message";

export function initSocket(io: IOServer) {
    io.on("connection", (socket) => {
        socket.on("joinRoom", async ({ room, username }) => {
            socket.join(room);
            const lastMessages = await Message.find({ room }).sort({ createdAt: 1 }).limit(200).lean();
            socket.emit("history", lastMessages);
            socket.to(room).emit("systemMessage", { text: `${username} joined the room`, createdAt: new Date().toISOString() });
        });

        socket.on("leaveRoom", ({ room, username }) => {
            socket.leave(room);
            socket.to(room).emit("systemMessage", { text: `${username} left the room`, createdAt: new Date().toISOString() });
        });

        socket.on("chatMessage", async ({ room, sender, text }) => {
            const msg = new Message({ room, sender, text, createdAt: new Date() });
            await msg.save();
            io.to(room).emit("message", { _id: msg._id, room, sender, text, createdAt: msg.createdAt });
        });

        socket.on("disconnecting", () => {
            const rooms = Array.from(socket.rooms).filter((r) => r !== socket.id);
            rooms.forEach((room) => {
                socket.to(room).emit("systemMessage", { text: `A user disconnected`, createdAt: new Date().toISOString() });
            });
        });
    });
}
