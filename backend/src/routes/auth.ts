import { Router } from "express";
import { signup, login, updatePassword, getCurrentUser, checkEmail } from "../controllers/authController";
import { auth } from "../middleware/auth";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/update-password", auth, updatePassword);
router.get("/me", auth, getCurrentUser);
router.post("/check-email", checkEmail);

export default router;