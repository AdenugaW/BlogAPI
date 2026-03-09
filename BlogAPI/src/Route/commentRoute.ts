import express from "express";
import { createComment } from "../Controller/commentController.js";
import { authentication } from "../Middlewares/Authentication.js";
import { Router } from "express";

const route = Router();

route.post("/:id/comment", authentication, createComment);

export default route;
