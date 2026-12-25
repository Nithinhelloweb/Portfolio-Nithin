import mongoose, { Document, Schema } from 'mongoose';
import type { IProfileDTO, IServiceItem, ISocialLink } from '../types/shared.js';

export interface IProfileDocument extends Omit<IProfileDTO, '_id'>, Document {}

const socialLinkSchema = new Schema<ISocialLink>(
  {
    platform: {
      type: String,
      enum: ['email', 'github', 'linkedin', 'facebook', 'instagram'],
      required: true,
    },
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const serviceItemSchema = new Schema<IServiceItem>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    iconKey: {
      type: String,
      enum: ['design', 'development', 'maintenance'],
      required: true,
    },
  },
  { _id: false }
);

const profileSchema = new Schema<IProfileDocument>(
  {
    greeting: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    mobileGreeting: { type: String, required: true, trim: true },
    mobileRole: { type: String, required: true, trim: true },
    heroImageUrl: { type: String, required: true, trim: true },
    mobileHeroImageUrl: { type: String, required: true, trim: true },
    logoText: { type: String, required: true, trim: true, default: 'NV' },
    itBerriesTitle: { type: String, required: true, trim: true },
    itBerriesSummary: { type: String, required: true, trim: true },
    itBerriesFullText: { type: String, required: true, trim: true },
    itBerriesLinkUrl: { type: String, trim: true, default: '' },
    aboutHeading: { type: String, required: true, trim: true, default: 'ABOUT ME' },
    aboutIntro: { type: String, required: true, trim: true },
    aboutExpanded: { type: String, required: true, trim: true },
    services: { type: [serviceItemSchema], default: [] },
    contactIntro: { type: String, required: true, trim: true },
    socialLinks: { type: [socialLinkSchema], default: [] },
    footerCopyright: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const Profile = mongoose.model<IProfileDocument>('Profile', profileSchema);
