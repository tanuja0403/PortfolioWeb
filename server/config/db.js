import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer;

async function useInMemoryDB(reason) {
  memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri();
  console.warn(`${reason} Using in-memory MongoDB.`);
  return uri;
}

export async function connectDB() {
  let uri = process.env.MONGODB_URI;

  if (!uri) {
    uri = await useInMemoryDB("No MONGODB_URI set.");
  }

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri);
  } catch (err) {
    if (memoryServer || !process.env.MONGODB_URI) throw err;
    console.warn(`MongoDB connection failed (${err.message}).`);
    uri = await useInMemoryDB("Falling back to");
    await mongoose.connect(uri);
  }
}

export async function stopDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
}
