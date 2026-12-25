import mongoose from 'mongoose';

let connected = false;

export async function connectDB(): Promise<boolean> {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio_tomasz_gajda';

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    connected = true;
    console.log(`[DB] Connected to MongoDB at ${uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')}`);
    return true;
  } catch (error) {
    connected = false;
    console.error('[DB] Failed to connect to MongoDB:', error instanceof Error ? error.message : error);
    return false;
  }
}

export function isDbConnected(): boolean {
  return connected && mongoose.connection.readyState === 1;
}
