import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import connectDatabase from "./config/database.js";
import apiRoutes from "./routes/routes.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = express();

// Lejon CORS për të gjitha origin-et
app.use(cors());

// Përkrahja e JSON në request body
app.use(express.json());

// 📌 Bën folderin "upload" publik
app.use("/upload", express.static(path.join(process.cwd(), "upload")));

// Routes me prefix /api
app.use("/api", apiRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
