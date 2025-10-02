import type { Request, Response } from "express"
import AppError from "../utils/ApiError.js"
import uploadOnCloudinary from "../config/cloudinary.js";
import { Dataset } from "../models/dataset.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import path from "path";


const createDataset = async (req: Request, res: Response) => {
    try {
        const { title, author, tags, experimentType, metadata } = req.body;
        if (!title || !author || !tags || !experimentType) {
            throw new AppError(400, "All fields are required")
        }
        const userId = (req as any).user._id; 
    
        // file validation
        if (!req.file) {
          throw new AppError(400, "File is required")
        }
    
        // upload file to cloudinary
        const normalizedPath = path.resolve(req.file.path);
        const fileUrl = await uploadOnCloudinary(normalizedPath);
        if (!fileUrl) {
            throw new AppError(500, "File upload failed")
        }
        // create dataset document
        const dataset = await Dataset.create({
          ownerId: userId,
          title,
          author,
          tags,
          experimentType,
          dateOfExperiment: Date.now(),
          fileUrl,
          fileType: req.file.mimetype.split("/")[1], // example: csv, json, txt
          fileSize: req.file.size,
          metadata: metadata ? JSON.parse(metadata) : {},
        });
    
        return res
            .status(201)
            .json(new ApiResponse(201, "Dataset created successfully", dataset));
    } catch (error) {
        console.log("Error in createDataset", error)
        return res
            .status(500)
            .json(new AppError(500, "Error in createDataset"))
    }
}

const getDataset = async (req: Request, res: Response) => {
    try {
        const dataset = await Dataset.find({ ownerId: (req as any).user._id });
        if (!dataset) {
            throw new AppError(404, "Dataset not found")
        }
        return res
            .status(200)
            .json(new ApiResponse(200, "Dataset fetched successfully", dataset))
    } catch (error) {
        console.log("Error in getDataset", error)
        return res
            .status(500)
            .json(new AppError(500, "Error in getDataset"))
    }
}

export { createDataset , getDataset }

