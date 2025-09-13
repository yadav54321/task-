// backend/server.js
import express from "express";
import http from "http";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import initSocket from "./socket/index.js"; // <-- import socket

dotenv.config();

const app = express();
const server = http.createServer(app);

const allowedOrigins = ["http://localhost:3000", "http://localhost:3001"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("CORS not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => res.send("API is running 🚀"));

// ✅ Init Socket.IO and attach to app
const io = initSocket(server, allowedOrigins);
app.set("io", io);

// ✅ MongoDB connect
const uri = process.env.MONGO_URI;
mongoose
  .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) =>
    console.error("❌ MongoDB connection error:", err?.message || err)
  );

mongoose.connection.on("connected", () =>
  console.log("mongoose event: connected")
);
mongoose.connection.on("error", (err) =>
  console.error("mongoose event: error ->", err)
);
mongoose.connection.on("disconnected", () =>
  console.log("mongoose event: disconnected")
);

// ✅ Start server
const port = process.env.PORT || 5000;
server.listen(port, () => console.log(`Server listening on port ${port}`));
