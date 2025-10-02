import type { Request, Response } from "express";
import { Dataset } from "../models/dataset.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { User } from "../models/user.model.js";


const getAllDataset = async (req: Request, res: Response) => {
    try {
        const datasets = await Dataset.find({});
        if (!datasets) throw new ApiError(404, "Datasets not found");
        return res
            .status(200)
            .json(new ApiResponse(200, "Datasets fetched successfully", datasets));
    } catch (error) {
        console.log("Error fetching datasets", error);
        return res
            .status(500)
            .json(new ApiError(500, "Internal Server Error"));
    }
}

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find({ role: "researcher" });
        if (!users) throw new ApiError(404, "Users not found");
        return res
            .status(200)
            .json(new ApiResponse(200, "Users fetched successfully", users));
    } catch (error) {
        console.log("Error fetching users", error);
        return res
            .status(500)
            .json(new ApiError(500, "Internal Server Error"));
    }
}

const getDatasetById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const dataset = await Dataset.findById(id);
        if (!dataset) throw new ApiError(404, "Dataset not found");
        return res
            .status(200)
            .json(new ApiResponse(200, "Dataset fetched successfully", dataset));
    } catch (error) {
        console.log("Error fetching dataset", error);
        return res
            .status(500)
            .json(new ApiError(500, "Internal Server Error"));
    }
}

const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) throw new ApiError(404, "User not found");
        user.approved = true;
        await user.save();
        return res
            .status(200)
            .json(new ApiResponse(200, "User updated successfully", user));
    } catch (error) {
        console.log("Error updating user", error);
        return res
            .status(500)
            .json(new ApiError(500, "Internal Server Error"));
    }
}

export { getAllDataset, getDatasetById, updateUser, getAllUsers }