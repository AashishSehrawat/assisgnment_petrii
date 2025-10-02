import express from "express";
import { verifyAdmin, verifyJWT } from "../middleware/auth.middleware.js";
import { getAllDataset, getDatasetById, updateUser, getAllUsers } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/datasets", verifyJWT, verifyAdmin, getAllDataset);
router.get("/dataset/:id", verifyJWT, verifyAdmin, getDatasetById);
router.put("/updateUser/:id", verifyJWT, verifyAdmin, updateUser);
router.get("/users", verifyJWT, verifyAdmin, getAllUsers);

export default router;
