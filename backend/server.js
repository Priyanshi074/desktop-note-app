import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import { connectDB } from "./db.js";
import { PORT } from "./config.js";

import authRoutes from "./routes/auth.js";
import notesRoutes from "./routes/notes.js";
import { protect } from "./middleware/auth.js";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./config.js";
import User from "./models/User.js";

connectDB();
const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// attach io to req
app.use((req, _res, next) => {
  req.io = io;
  next();
});

// routes
app.use("/auth", authRoutes);
app.use("/notes", notesRoutes);

// socket auth
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return next(new Error("Unauthorized"));
    socket.userId = user._id.toString();
    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});

io.on("connection", (socket) => {
  console.log("🔌 Socket connected", socket.userId);
  socket.join(socket.userId);
});

server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
