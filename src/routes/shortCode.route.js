import { Router } from "express";
import {
  httpGetLongUrlFromShortCode,
  httpGenerateShortCode,
} from "../controllers/shortCode.controller.js";

const shortCodeRouter = Router();

shortCodeRouter.post("/short", httpGenerateShortCode);
shortCodeRouter.get("/original/:shortCode", httpGetLongUrlFromShortCode);
export default shortCodeRouter;
