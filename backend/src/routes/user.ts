import { Router } from "express";
import { auth } from "../middleware/auth";
import { listStores, searchStores, submitRating, updateRating, getStoreById, getStoreRatings, getUserRatings } from "../controllers/userController";

const router = Router();

router.use(auth);

router.get("/stores", listStores);
router.get("/stores/search", searchStores);
router.get("/stores/:id", getStoreById);
router.get("/stores/:storeId/ratings", getStoreRatings);
router.post("/ratings", submitRating);
router.put("/ratings/:storeId", updateRating);
router.get("/ratings", getUserRatings);

export default router;
