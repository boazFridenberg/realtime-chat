import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
    room: { type: String, required: true },
    sender: { type: String, required: true },
    text: { type: String, required: true },
    createdAt: { type: Date, default: () => new Date() }
});

const Message = mongoose.model("Message", MessageSchema);

export default Message;
