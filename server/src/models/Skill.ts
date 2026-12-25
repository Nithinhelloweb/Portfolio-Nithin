import mongoose, { Document, Schema } from 'mongoose';
import type { ISkillDTO } from '../types/shared.js';

export interface ISkillDocument extends Omit<ISkillDTO, '_id'>, Document {}

const skillSchema = new Schema<ISkillDocument>(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['USING_NOW', 'LEARNING', 'OTHER_SKILLS'],
      required: true,
    },
    iconKey: { type: String, required: true, trim: true },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, order: 1 });

export const Skill = mongoose.model<ISkillDocument>('Skill', skillSchema);
