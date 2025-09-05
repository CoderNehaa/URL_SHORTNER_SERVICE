import mongoose from "mongoose";
import { MONGO_DB_URL } from "../config/config.js";

export const connectDB = () => {
  mongoose
    .connect(MONGO_DB_URL)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.error("MongoDB connection error:", err));
};
