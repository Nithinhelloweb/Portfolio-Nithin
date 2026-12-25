import mongoose, { Document, Schema } from 'mongoose';
import type { IProjectDTO } from '../types/shared.js';

export interface IProjectDocument extends Omit<IProjectDTO, '_id'>, Document {}

const projectSchema = new Schema<IProjectDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    fullCaseStudy: { type: String, required: true, trim: true },
    tags: {
      type: [String],
      enum: ['coded', 'designed'],
      required: true,
      default: ['coded'],
    },
    techStack: { type: [String], default: [] },
    imageUrl: { type: String, required: true, trim: true },
    demoUrl: { type: String, trim: true, default: '' },
    repoUrl: { type: String, trim: true, default: '' },
    featured: { type: Boolean, default: false },
    defaultHover: { type: Boolean, default: false },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ order: 1 });
projectSchema.index({ tags: 1 });

export const Project = mongoose.model<IProjectDocument>('Project', projectSchema);
