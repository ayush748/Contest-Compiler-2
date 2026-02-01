import mongoose from "mongoose";

const ContestSchema = new mongoose.Schema({
  title: { type: String, required: true },

  status: {
    type: String,
    enum: ["waiting", "running", "ended"],
    default: "waiting"
  },

  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  participants: [
    { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  ],

  joinRequests: [
    { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  ],

  questions: [
    {
      question: { type: String, required: true },
      options: {
        type: [String],
        validate: v => v.length === 4
      },
      correct: { type: String, required: true }
    }
  ],

  joinCode: { type: String, unique: true }
});

export default mongoose.model("Contest", ContestSchema);
