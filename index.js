import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";



import hospitalRouter from "./hospitals/route.js";
import doctorRouter from "./doctors/route.js";
import patientRouter from "./patients/route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.use("/hospitals", hospitalRouter);
app.use("/doctors", doctorRouter);
app.use("/patients", patientRouter);
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use((req, res, next) => {
  console.log(req.method, req.url , req.body);
  next();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
  });
});
