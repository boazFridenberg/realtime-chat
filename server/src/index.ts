import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import cors from "cors";
import { connectMongo } from "./utils/mongo";
import { initSocket } from "./socket";
import Message from "./models/Message";

dotenv.config();

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "";
const FRONTEND = process.env.FRONTEND_URL || "http://localhost:5173";

const app = express();
app.use(cors({ origin: FRONTEND }));
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/messages/:room", async (req, res) => {
    const { room } = req.params;
    const messages = await Message.find({ room }).sort({ createdAt: 1 }).limit(200).lean();
    res.json(messages);
});

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: FRONTEND,
        methods: ["GET", "POST"]
    }
});

initSocket(io);

async function start() {
    await connectMongo(MONGO_URI);
    httpServer.listen(PORT);
}

start();
