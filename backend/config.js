import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 4000;
export const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/notesapp";
export const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwt";
export const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";
