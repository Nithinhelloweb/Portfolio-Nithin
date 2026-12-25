import mongoose, { Document, Schema } from 'mongoose';

export interface IAdminDocument extends Document {
  email: string;
  passwordHash: string;
  name: string;
}

const adminSchema = new Schema<IAdminDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true, default: 'Portfolio Admin' },
  },
  { timestamps: true }
);

export const Admin = mongoose.model<IAdminDocument>('Admin', adminSchema);
