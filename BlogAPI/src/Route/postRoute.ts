import express from "express";
import {
  createPost,
  getPost,
  getSinglePost,
  updatePost,
  deletePost,
} from "../Controller/postController.js";
import Authentication from "../Middlewares/Authentication.js";
import { Router } from "express";

const route = Router();

route.post("/Post", Authentication, createPost);
route.get("/Post", Authentication, getPost);
route.get("/Post/:id", Authentication, getSinglePost);
route.put("/Post", Authentication, updatePost);
route.delete("/Post", Authentication, deletePost);

export default route;
