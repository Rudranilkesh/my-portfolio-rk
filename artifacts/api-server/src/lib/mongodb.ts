import mongoose, { Schema, type Document } from "mongoose";
import { logger } from "./logger";

export interface ICounter extends Document {
  key: string;
  count: number;
  updatedAt: Date;
}

const CounterSchema: Schema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, required: true, default: 0 },
}, {
  timestamps: true
});

export const Counter = mongoose.models.Counter || mongoose.model<ICounter>("Counter", CounterSchema);

const PortfolioLikeSchema = new Schema({
  visitorId: { type: String, required: true, unique: true },
  liked: { type: Boolean, required: true, default: false },
}, { timestamps: true });

export const PortfolioLike = mongoose.models.PortfolioLike || mongoose.model("PortfolioLike", PortfolioLikeSchema);

export async function connectMongoDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("MONGODB_URI is required in production");
    }
    logger.warn("MONGODB_URI environment variable is not defined. Falling back to local MongoDB connection at 'mongodb://127.0.0.1:27017/portfolio'");
  }

  const connectionUri = uri || "mongodb://127.0.0.1:27017/portfolio";

  try {
    await mongoose.connect(connectionUri);
    logger.info("Connected to MongoDB successfully");
  } catch (error) {
    logger.error("Failed to connect to MongoDB. Check credentials, network access, and MONGODB_URI.");
    throw new Error("MongoDB connection failed");
  }
}
