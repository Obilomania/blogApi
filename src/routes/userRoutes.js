import express from "express";
import { changePassword, loginUser, logOut, refreshToken, registerUser, updateProfile, viewProfile } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";


const router = express.Router();


//Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, viewProfile)
router.put("/update", protect, updateProfile)
router.put("/change-password", protect, changePassword)
router.get("/logout", logOut)
router.post("/refresh-token", refreshToken);



export default router;