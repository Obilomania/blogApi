import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) {
      res.status(401);
      throw new Error("User not Authourized, Please Login");
    }

    const verified = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    const user = await User.findById(verified.userId).select("-password");
    
    if (!user) {
      res.status(401);
      throw new Error("User Not Found, Please Login");
    }

    req.user = user;

    next();
  } catch (error) {
    res.status(401);
    throw new Error("User not Authourized, Please Login");
  }
};
