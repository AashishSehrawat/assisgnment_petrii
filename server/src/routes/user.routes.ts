import express from "express";
import { verifyJWT } from "../middleware/auth.middleware.js";
import upload from "../middleware/multer.middleware.js";
import { createDataset, getDataset } from "../controllers/user.controller.js";

const app = express.Router();

app.post("/dataset", verifyJWT, upload.single("file"), createDataset)
app.get("/dataset", verifyJWT, getDataset)

export default app;