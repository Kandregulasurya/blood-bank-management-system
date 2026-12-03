import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import donorRoutes from "./routes/donorRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import facilityRoutes from "./routes/facilityRoutes.js";
import { swaggerUi, swaggerDocs } from "./openapi/index.js";

dotenv.config();
const app = express();

app.use(express.json());

// Reflect the request origin so the API works from localhost and from any
// deployed frontend. If you want a strict allow-list, replace `origin: true`
// with an array such as [process.env.FRONTEND_URL, "http://localhost:5173"].
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use("/api/doc", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// 🧩 Routes

app.use("/api/auth", authRoutes);

app.use("/api/donor", donorRoutes);

app.use("/api/facility", facilityRoutes);

app.use("/api/admin", adminRoutes);

import bloodLabRoutes from "./routes/bloodLabRoutes.js";
app.use("/api/blood-lab", bloodLabRoutes);

import hospitalRoutes from "./routes/hospitalRoutes.js";
app.use("/api/hospital", hospitalRoutes);

// 🗄️ DB Connection - use centralized connect helper and start server after connection
import connectDB from "./config/db.js";

(async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
  } catch (err) {
    console.error("Server failed to start due to DB connection error", err);
    process.exit(1);
  }
})();
