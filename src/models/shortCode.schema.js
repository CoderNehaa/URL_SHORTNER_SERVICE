// This has mongoose schema
import mongoose from "mongoose";

const shortCodeSchema = new mongoose.Schema({
  longUrl: {
    type: String,
    required: true,
    unique: true,
  },
  shortCode: {
    type: String,
    required: true,
    unique: true,
  },
  useCount: {
    type: Number,
    required: false,
    default: 0, //this count tracks how many times shortCode has hit and gave original URL
  },
});

export const ShortCodeModel = mongoose.model("ShortCode", shortCodeSchema);
