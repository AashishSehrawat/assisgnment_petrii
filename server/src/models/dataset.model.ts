import { Schema, model, Document, Types } from "mongoose";

export interface IDataset extends Document {
    ownerId: Types.ObjectId;
    title: string;
    author: string;
    tags: string;
    experimentType: string;
    dateOfExperiment: Date;
    fileType: "csv" | "json" | "txt";
    fileSize: number;
    fileUrl: string;
    metadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
}

const DatasetSchema = new Schema<IDataset>(
    {
        ownerId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        title: {
            type: String,
            required: true,
            index: true
        },
        author: {
            type: String,
            required: true,
            index: true
        },
        tags: {
            type: String,
            required: true,
            index: true

        },
        experimentType: {
            type: String,
            required: true,
            index: true

        },
        dateOfExperiment: {
            type: Date,
            required: true,
            index: true

        },
        fileType: {
            type: String,
            required: true
        },
        fileSize: {
            type: Number,
            required: true
        },
        fileUrl: {
            type: String,
            required: true
        },
        metadata: { type: Schema.Types.Mixed },
    },
    { timestamps: true }
);

// Full-text search index
DatasetSchema.index({
    title: "text",
    author: "text",
    tags: "text",
    experimentType: "text",
});

export const Dataset = model<IDataset>("Dataset", DatasetSchema);
