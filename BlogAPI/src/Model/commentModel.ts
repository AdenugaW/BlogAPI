import mongoose from "mongoose";
const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    creator: {
      type: mongoose.Types.ObjectId,
      ref: "Users",
    },
  },
  { timestamps: false },
);

const model = mongoose.model("Comments", commentSchema);
export default model;
