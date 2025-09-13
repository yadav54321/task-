// backend/socket/index.js
import { Server as IOServer } from "socket.io";
import jwt from "jsonwebtoken";

export default function initSocket(server, allowedOrigins) {
  const io = new IOServer(server, {
    cors: {
      origin: allowedOrigins,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  // Optional: JWT auth middleware
  io.use((socket, next) => {
    const rawToken =
      socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!rawToken) return next();
    const token = rawToken.replace("Bearer ", "");
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = payload; // attach decoded user
      return next();
    } catch (err) {
      console.warn("⚠️ Socket auth failed:", err.message);
      return next(); // allow anyway (or reject with next(new Error("unauthorized")))
    }
  });

  io.on("connection", (socket) => {
    console.log("✅ Socket connected:", socket.id);

    // join project room
    socket.on("joinProject", (projectId) => {
      if (!projectId) return;
      const room = `project_${projectId}`;
      socket.join(room);
      console.log(`📌 Socket ${socket.id} joined room ${room}`);
    });

    // leave project room
    socket.on("leaveProject", (projectId) => {
      if (!projectId) return;
      const room = `project_${projectId}`;
      socket.leave(room);
      console.log(`🚪 Socket ${socket.id} left room ${room}`);
    });

    socket.on("disconnect", (reason) => {
      console.log(`❌ Socket ${socket.id} disconnected:`, reason);
    });
  });

  return io;
}
