import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import dbConnect from "./config/dbConnect.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import adminRouter from "./routes/admin.routes.js";
dotenv.config();

dbConnect();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: [process.env.CLIENT_URI as string, "http://localhost:5173"],
    credentials:true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
); 

// routes
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/admin", adminRouter)

export default app;