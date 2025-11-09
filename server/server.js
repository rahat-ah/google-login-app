import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import bookRouter from "./routes/bookRouter.js";
import { google } from "googleapis";
import cookieParser from "cookie-parser";
import { authenticateJWT } from "./middlewere/jwtMiddlewere.js";
import UserModel from "./models/userModel.js";

const app = express();
dotenv.config();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // allow sending cookies
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/user", userRouter);
app.use("/book", bookRouter);

//CREATE AUTH CLIENT
const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
const redirectUrl = process.env.GOOGLE_REDIRECT_URI;
export const oauth2client = new google.auth.OAuth2(
  clientId,
  clientSecret,
  redirectUrl
);

mongoose
  .connect(process.env.MONGOURL)
  .then(() => console.log("mongo db atlas connected succesfully"))
  .catch((err) => console.log(err));

app.get("/", authenticateJWT, async (req, res) => {
  const userInfo = await UserModel.findOne({email:req.user.email})
  return res.status(200).json({ msg: "Profile info", userInfo });
});

app.listen(process.env.PORT, () => {
  console.log("server is succesfully started at port:" + process.env.PORT);
});
