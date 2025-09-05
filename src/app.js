import express from "express";
import shortCodeRouter from "./routes/shortCode.route.js";
import { connectDB } from "./utils/connectDB.js";
import { PORT } from "./config/config.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json("Hello World!");
});

app.use("/url", shortCodeRouter);

app.listen(PORT, () => {
  connectDB();
  console.log("Server started listening on port", PORT);
});
