import mongoose from 'mongoose';

export interface VisitDocument {
  ipHash: string;
  path: string;
  referrer: string;
  userAgent: string;
  screen: string;
  notified: boolean;
  createdAt: Date;
}

const visitSchema = new mongoose.Schema<VisitDocument>(
  {
    ipHash: {
      type: String,
      required: true,
      index: true,
      maxlength: 64,
    },
    path: {
      type: String,
      required: true,
      trim: true,
      maxlength: 256,
    },
    referrer: {
      type: String,
      default: 'Direct',
      trim: true,
      maxlength: 512,
    },
    userAgent: {
      type: String,
      default: 'Unknown',
      trim: true,
      maxlength: 512,
    },
    screen: {
      type: String,
      default: 'Unknown',
      trim: true,
      maxlength: 64,
    },
    notified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const VisitModel =
  mongoose.models.Visit || mongoose.model<VisitDocument>('Visit', visitSchema);
