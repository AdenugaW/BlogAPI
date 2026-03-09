import express, { NextFunction } from "express";
import mongoose from "mongoose";
import { Request, Response } from "express";
import userRoute from "./Route/userRoute.js";
import postRoute from "./Route/postRoute.js";
import commentRoute from "./Route/commentRoute.js";
import env from "dotenv";
import cookieParser from "cookie-parser";
env.config();
const PORT = process.env.PORT || 3000;
mongoose
  .connect(process.env.LIVE_DB as string)
  .then(() => console.log("Mongoose connected successfully!"))
  .catch((error) => console.error(error));

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(userRoute);
app.use(postRoute);
app.use(commentRoute);

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error(error);
  res
    .status(error.status || 500)
    .json({ message: error.message || "server error" });
});

app.listen(PORT, () => {
  console.log("App is running");
});
