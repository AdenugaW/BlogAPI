import { Request, Response, NextFunction } from "express";
import commentModel from "../Model/commentModel.js";
import postModel from "../Model/postModel.js";
import { userInfo } from "node:os";

// create comment
export const createComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  const userInfo = (req as any).user;
  const { content } = req.body;
  // check if the post is existing
  const thePost = await postModel.findById(id);
  if (!thePost) {
    return res.status(404).json({ message: "Post not found!" });
  }
  try {
    const newComment = new commentModel({
      content,
      creator: userInfo.userId,
      post: thePost,
    });
    const savedComment = await newComment.save();
    console.log(
      await postModel.findByIdAndUpdate(id, { $push: savedComment._id }),
    );
    return res
      .status(201)
      .json({ comment: newComment, message: "Comment added successfully!" });
  } catch (error) {
    next(error);
  }
};
