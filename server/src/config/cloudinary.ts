import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv"
dotenv.config()
import fs from "fs";
import path from "path";
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
    api_key: process.env.CLOUDINARY_API_KEY!,
    api_secret: process.env.CLOUDINARY_API_SECRET!,
});

const uploadOnCloudinary = async (filePath: string) => {
    try {
        if (!filePath) {
            return null;
        }
        const normalizedPath = path.resolve(filePath);
        const uploadResult = await cloudinary.uploader.upload(
            normalizedPath,
            {
                resource_type: "raw"
            }
        )
        fs.unlinkSync(filePath)
        return uploadResult.secure_url
    } catch (error) {
        console.log("Error in uploadOnCloudinary", error)
        fs.unlinkSync(filePath)
        return null;
    }
}

export default uploadOnCloudinary;
