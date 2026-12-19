import mongoose from 'mongoose';

let mongoConnected = false;

export async function connectDatabase(): Promise<boolean> {
  if (mongoose.connection.readyState === 1) {
    mongoConnected = true;
    return true;
  }

  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    mongoConnected = false;
    console.info('MONGODB_URI not set. Contact form is using local file storage fallback.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    mongoConnected = true;
    console.info('Connected to MongoDB successfully.');
    return true;
  } catch (error) {
    mongoConnected = false;
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.warn(`MongoDB connection unavailable (${message}). Falling back to local storage.`);
    return false;
  }
}

export function isMongoConnected(): boolean {
  return mongoConnected && mongoose.connection.readyState === 1;
}
