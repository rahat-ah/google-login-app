import bcrypt from "bcrypt";
import UserModel from "../models/userModel.js";
import { oauth2client } from "../server.js";
import jwt from "jsonwebtoken";
import { google } from "googleapis";

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const currentUser = await UserModel.findOne({ email });
    if (currentUser) {
      return res.status(409).json({ msg: "user already exists" });
    }
    const user = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });
    
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json("error happned", error);
  }
};
export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "user not found" });
    }
    const isPasswordMatched = await bcrypt.compare(password, user.password);
    
    if (!isPasswordMatched) {
      return res.status(404).json({ msg: "user not found" });
    }
    const token = jwt.sign({email},process.env.JWT_SECRET,{expiresIn:"1h"})
    res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        maxAge:60*60*1000
    })
    return res.status(200).json({ msg: "login successfull", user });
  } catch (error) {
    return res.status(500).json(error);
  }
};

export const loginWithGoogle = (req, res) => {
  const authUrl = oauth2client.generateAuthUrl({
    access_type: "offline",
    scope: [
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/drive.metadata.readonly",
    ],
  });

   res.status(200).json(authUrl);
};
export const authGoogle = async (req, res) => {
  const code = req.query.code;
  try {
    const { tokens } = await oauth2client.getToken({
      code,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI,
    });

    oauth2client.setCredentials(tokens);

    const oauth2 = google.oauth2({
      auth: oauth2client,
      version: "v2",
    });
    const drive = google.drive({
      auth: oauth2client,
      version: "v3",
    });
    const userInfo = await oauth2.userinfo.get();
    const driveData = await drive.files.list({
        pageSize:20,
        fields:"files(id, name, mimeType, size, modifiedTime, webViewLink,iconLink)"
    })

    const token = jwt.sign(
      {
        email:userInfo.data.email
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" } 
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 1000,
    });

    const userEmail = await UserModel.findOne({email:userInfo.data.email})
    if(userEmail){
       return res.redirect(`${process.env.FRONTEND_URL}/`)
    }
    const user = new UserModel({
        name:userInfo.data.name,
        email:userInfo.data.email,
        isGoogleLoggedIn:true,
        profilePictureUrl:userInfo.data.picture,
        driveData:driveData
    })
    await user.save()
    return res.redirect(`${process.env.FRONTEND_URL}/`)
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Something went wrong" });
  }
};
