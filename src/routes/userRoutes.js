import express from "express";
import { loginUser, registerUser, updateProfile, viewProfile } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";


const router = express.Router();


//Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, viewProfile)
router.put("/update", protect, updateProfile)


export default router;