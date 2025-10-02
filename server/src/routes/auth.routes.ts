import express from "express";
import { registerUser, loginUser, logoutUser } from "../controllers/auth.contoller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", verifyJWT, logoutUser);

router.get("/me", verifyJWT, (req, res) => {
    res.json({
        success: true,
        user: req.user,
    });
});

export default router;
