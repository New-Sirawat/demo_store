import dotenv from 'dotenv'
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import router from './routes/router.js'
import dataconnect from './DBconnect.js'

dotenv.config()
const app = express()
const port = process.env.API_PORT;

// Create HTTP server and attach Socket.io
const server = createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// Middleware
app.use(express.json())
app.use(express.static('public'))
app.use(router)

// Connect to Database
dataconnect();

// ─── Socket.io Real-time Chat ────────────────────────────

io.on("connection", (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  // Join a chat room
  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`📢 Socket ${socket.id} joined room: ${roomId}`);
  });

  // Send a message to a room
  socket.on("send_message", (data) => {
    // data = { roomId, message, sender, ... }
    io.to(data.roomId).emit("receive_message", data);
    console.log(`💬 Message in room ${data.roomId}: ${data.message}`);
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});

// ─── Start Server ────────────────────────────────────────

server.listen(port, () => {
  console.log(`🚀 Server listening on port ${port}`)
})