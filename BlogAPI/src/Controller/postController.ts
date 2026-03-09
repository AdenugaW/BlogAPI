import postModel from "../Model/postModel.js";
import userModel from "../Model/userModel.js";
import { NextFunction, Request, Response } from "express";

export const createPost = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const body = req.body;
  const userInfo = (req as any).user;
  if (!body.title || !body.desc) {
    const newError = new Error("Provide the needed inputs");
    next(newError);
  }
  try {
    const newPost = new postModel({ creator: userInfo.userId, ...body });
    const savedPost = await newPost.save();
    // get user info
    const user = await userModel.findById(userInfo.userId);
    // update the user model so the post created by the user will be there
    await userModel.findByIdAndUpdate(
      userInfo.userId,
      { $push: { posts: savedPost.id } },
      { new: true },
    );
    return res.status(201).json("Post created suucessfully");
  } catch (err) {
    console.error(err);
    next(err);
  }
};

export const getPost = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const getPost = await postModel.find();
    return res.json(getPost);
  } catch (error) {
    next(error);
  }
};

export const getSinglePost = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  try {
    const getSinglePost = await postModel.findById(id);
    return res.json(getSinglePost);
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id, ...others } = req.body;
  const userInfo = (req as any).user;
  const thePost = await postModel.findById(id);
  //check if the post is existing
  if (!thePost) {
    return res.json({ message: "Post does not exist" });
  }

  //check the ownership of the post
  if (userInfo.userId != thePost.creator) {
    return res.json({ message: "You are not auth" });
  }

  // update post
  const updatePost = await postModel.findByIdAndUpdate(
    id,
    { ...others },
    { new: true },
  );
  return res.json({ message: "Post updated successfully!" });
};

export const deletePost = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.body;
  const userInfo = (req as any).user;
  const thePost = await postModel.findById(id);
  //check if the post is existing
  if (!thePost) {
    return res.json({ message: "Post does not exist" });
  }
  //check the ownership of the post
  if (userInfo.userId != thePost.creator) {
    return res.json({ message: "You are not authorized!" });
  }
  try {
    const deletePost = await postModel.findByIdAndDelete(id);
    await userModel.findByIdAndUpdate(
      userInfo.userId,
      { $pull: { todos: id } },
      { new: true },
    );
    return res.json({ message: "Post deleted successfully!" });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

export default createPost;
