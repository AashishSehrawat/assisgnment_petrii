import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
dotenv.config();

// generate access token
const generateAccessToken = async (userId: string) => {
    try {
        const accessToken = jwt.sign(
            {
                userId
            },
            process.env.ACCESS_TOKEN_SECRET as string,
            {
                expiresIn: "1d"
            }
        )
        console.log("accessToken in generateAccessToken function : ", accessToken)
        return accessToken
    } catch (error) {
        console.log("Error in generateAccessToken", error)
        throw new ApiError(400, "Error in Token generation")
    }
}

// register controller
const registerUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body
        if ([name, password, email].some((feild) => feild?.trim === "")) {
            throw new ApiError(400, "All fields are required")
        }

        const existedUser = await User.findOne({ email })
        if (existedUser) {
            throw new ApiError(400, "User already exists")
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const userRole = role == "admin" ? "admin" : "researcher"
        const user = await User.create({ 
            name, 
            email, 
            password: hashedPassword, 
            role: userRole
        })

        const accessToken = await generateAccessToken(user._id.toString())

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        })
        req.user = user

        return res
            .status(201)
            .json(new ApiResponse(201, "User registered successfully", user))
    } catch (error) {
        console.log("Error in registerUser", error)
        throw new ApiError(400, "Error in registerUser")
    }
}

// login controller
const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        if ([email, password].some((feild) => feild?.trim === "")) {
            throw new ApiError(400, "All fields are required")
        }
        const user = await User.findOne({ email })
        if (!user) {
            throw new ApiError(400, "User not found")
        }
        const isPasswordMatched = await bcrypt.compare(password, user.password as string)
        if (!isPasswordMatched) {
            throw new ApiError(400, "Invalid password")
        }

        const accessToken = await generateAccessToken(user._id.toString())
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        })
        req.user = user
        return res
            .status(200)
            .json(new ApiResponse(200, "User logged in successfully", user))
    } catch (error) {
        console.log("Error in loginUser", error)
        throw new ApiError(400, "Error in loginUser")
    }
}

// logout controller
const logoutUser = async (req: Request, res: Response) => {
    try {
        const user = req.user
        if (!user) {
            throw new ApiError(400, "User not found")
        }
        res.clearCookie("accessToken")
        return res
            .status(200)
            .json(new ApiResponse(200, "User logged out successfully", user))
    } catch (error) {
        console.log("Error in logoutUser", error)
        throw new ApiError(400, "Error in logoutUser")
    }
}

export { registerUser, loginUser, logoutUser }