import mongoose from "mongoose";
const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
      unique: true,
    },
    creator: {
      type: mongoose.Types.ObjectId,
    },
    comment: [{ type: mongoose.Types.ObjectId, ref: "Comments" }],
  },
  { timestamps: true },
);

const model = mongoose.model("Post", postSchema);
export default model;
