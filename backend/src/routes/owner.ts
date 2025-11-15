import { Router } from "express";
import { auth } from "../middleware/auth";
import { requireRole } from "../middleware/roles";
import { validateBody } from "../middleware/validate";
import { addStoreSchema } from "../validation/schemas";
import { viewRaters, viewAverageRating, addStore, listStores, deleteStore } from "../controllers/ownerController";

const router = Router();

router.use(auth, requireRole("owner"));

router.post("/stores", validateBody(addStoreSchema.omit({ ownerId: true })), addStore);
router.get("/stores", listStores);
router.delete("/stores/:id", deleteStore);
router.get("/raters", viewRaters);
router.get("/average-rating", viewAverageRating);

export default router;