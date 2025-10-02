import { Schema, model, Document, Types } from 'mongoose';

export type Role = 'researcher' | 'admin';

export interface IUser {
    email: string;
    password: string;
    name: string;
    role: Role;
    approved: boolean;
}

export interface IUserDocument extends Document, IUser {
    _id: Types.ObjectId;
}

const UserSchema = new Schema<IUserDocument>({
    email: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    password: { 
        type: String,
        required: true  
    },
    name: { 
        type: String, 
        required: true 
    },
    role: { 
        type: String, 
        enum: ['researcher', 'admin'], 
        default: 'researcher' 
    },
    approved: { 
        type: Boolean, 
        default: false 
    }
}, { timestamps: true });

export const User = model<IUserDocument>('User', UserSchema);
