// This has controller fn for shortCode API

import {
  findOneByProperty,
  create,
  updateCount,
} from "../models/shortCode.model.js";
import { API_BASE_URL } from "../config/config.js";
import { nanoid } from "nanoid";

export const httpGenerateShortCode = async (req, res) => {
  try {
    const { longUrl } = req.body;
    if (!longUrl) {
      return res.status(400).json({
        success: false,
        message: "URL is required to generate short code!",
      });
    }

    // Check if already exists in DB, return
    const existing = await findOneByProperty({ longUrl });
    if (existing) {
      return res.status(200).json({
        success: true,
        message: "Short link fetched successfully!",
        data: existing,
      });
    }

    const shortCode = nanoid(6); //unique
    const result = await create(longUrl, shortCode);

    const shortUrl = getShortUrl(shortCode);
    return res.status(200).json({
      success: true,
      message: "Short link generated successfully!",
      data: { ...result.toObject(), shortUrl },
    });
  } catch (e) {
    console.error("Failed to get short code:", e);
    return res
      .status(500)
      .json({ success: false, message: "Failed to get short code! Try later" });
  }
};

export const httpGetLongUrlFromShortCode = async (req, res) => {
  try {
    const { shortCode } = req.params;
    if (!shortCode) {
      return res.status(400).json({
        success: false,
        message: "Short Code is required to fetch original URL!",
      });
    }

    // Check if already exists in DB, return
    const existing = await findOneByProperty({ shortCode });
    if (existing) {
      await updateCount(existing._id);
      return res.redirect(existing.longUrl);
    } else {
      return res.status(400).json({
        success: false,
        message: "Original URL not found!",
      });
    }
  } catch (e) {
    console.error("Failed to fetch URL:", e);
    return res.status(500).json({
      success: false,
      message: e.message || "Failed to fetch URL! Try later",
    });
  }
};

const getShortUrl = (shortCode) => {
  return `${API_BASE_URL}/url/original/${shortCode}`;
};
