import { Router } from "express";
import { auth } from "../middleware/auth";
import { requireRole } from "../middleware/roles";
import { addUser, addStore, deleteStore, dashboardStats, listUsers, listStores, getUserById, updateUser, deleteUser, getStoreById } from "../controllers/adminController";

const router = Router();

router.use(auth, requireRole("admin"));

router.post("/users", addUser);
router.post("/stores", addStore);
router.delete("/stores/:id", deleteStore);
router.get("/stats", dashboardStats);
router.get("/users", listUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.get("/stores", listStores);
router.get("/stores/:id", getStoreById);

export default router;
