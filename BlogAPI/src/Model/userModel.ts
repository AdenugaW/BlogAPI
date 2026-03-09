import mongoose from "mongoose";
import { timeStamp } from "node:console";
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    posts: [{ type: mongoose.Types.ObjectId, ref: "Posts" }],
    comments: [{ type: mongoose.Types.ObjectId, ref: "Comments" }],
  },
  { timestamps: true },
);

const model = mongoose.model("Users", userSchema);
export default model;
