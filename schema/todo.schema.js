import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  challenge: { type: String, required: true },
  startDate: { type: Date, default: Date.now },
  status: { type: String, enum: ["pending", "active", "done"], default: "pending" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export const Todo = mongoose.model("Todo", todoSchema);
