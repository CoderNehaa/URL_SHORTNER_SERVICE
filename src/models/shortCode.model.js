// This has DB queries
import { ShortCodeModel } from "./shortCode.schema.js";

export const create = async (longUrl, shortCode) => {
  const doc = new ShortCodeModel({ longUrl, shortCode });
  await doc.save();
  return doc;
};

export const findOneByProperty = async (property) => {
  return await ShortCodeModel.findOne(property);
};

export const updateCount = async (id) => {
  return await ShortCodeModel.findByIdAndUpdate(id, { $inc: { useCount: 1 } });
};
