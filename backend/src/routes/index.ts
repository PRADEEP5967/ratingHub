import { Router } from "express";
import authRoutes from "./auth";
import adminRoutes from "./admin";
import userRoutes from "./user";
import ownerRoutes from "./owner";

const router = Router();
router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);
router.use("/user", userRoutes);
router.use("/owner", ownerRoutes);

export default router;
