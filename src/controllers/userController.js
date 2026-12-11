import User from "../models/userModel.js";
import {
  generateAccessToken,
  generateRefreshToken,
  setTokens,
} from "../utilities/generateTokens.js";
import bcrypt from "bcryptjs";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    //   Validate request coming from the body
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    //Make sure the password is not less than 6 characters
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    //Check If UserName exists
    const userNameExists = await User.findOne({ username });
    if (userNameExists) {
      return res.status(400).json({ message: "Username already exists" });
    }

    //Check if the email already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    //Create a new user
    const newUser = await User.create({
      username,
      email,
      password,
      role: "User",
    });

    //Send Success response
    return res.status(201).json({
      message: "User created successfully",
      newUser: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate request
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User does not exist, please sign up" });
    }

    // Check if password is correct
    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Generate Token payload
    const tokenPayload = {
      userId: user._id,
      role: user.role,
      email: user.email,
      username: user.username,
    };

    // Generate Access Token
    const accessToken = generateAccessToken(tokenPayload);
    // Generate Refresh Token
    const refreshToken = generateRefreshToken(tokenPayload);
    // Set tokens in cookies
    setTokens(res, accessToken, refreshToken);

    // Send success response
    return res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const viewProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    if (!userId) {
      return res.status(400).json({ message: "Invalid user" });
    }
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User profile retrieved successfully",
      user,
    });


  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const { username, email } = req.body;
    if (email) {
      return res.status(400).json({ message: "Email cannot be updated" });
    }
    user.username = username || user.username;
    await user.save();
    return res.status(200).json({
      message: "User profile updated successfully",
      user,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
}

};

export const changePassword = async (req, res) => {};

export const logOut = async (req, res) => {};
