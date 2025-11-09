import express from "express";
import { login, register ,loginWithGoogle,authGoogle } from "../controller/authController.js";

export const userRouter = express.Router();

userRouter.post("/register", register);

userRouter.post("/login", login);

userRouter.get("/login-with-google", loginWithGoogle);

userRouter.get("/oauthgoogle",authGoogle);

export default userRouter;
