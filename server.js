import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" }
});

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// In-memory users store: socket.id -> { username, room }
const users = new Map();

function getUsersInRoom(room) {
  const list = [];
  for (const [id, u] of users.entries()) {
    if (u.room === room) list.push({ id, username: u.username });
  }
  return list;
}

io.on("connection", (socket) => {
  // Join event: user sends username & room
  socket.on("join", ({ username, room }) => {
    const cleanRoom = (room || "general").trim().toLowerCase();
    const cleanUser = (username || "Guest").trim() || "Guest";
    users.set(socket.id, { username: cleanUser, room: cleanRoom });
    socket.join(cleanRoom);

    // Welcome current user
    socket.emit("system", { text: `Welcome, ${cleanUser}! You joined #${cleanRoom}.` });
    // Notify others
    socket.to(cleanRoom).emit("system", { text: `${cleanUser} joined the room.` });

    io.to(cleanRoom).emit("roomUsers", {
      room: cleanRoom,
      users: getUsersInRoom(cleanRoom),
      count: getUsersInRoom(cleanRoom).length
    });
  });

  // Handle chat message
  socket.on("chatMessage", (msg) => {
    const user = users.get(socket.id);
    if (!user) return;
    const payload = {
      username: user.username,
      text: String(msg || "").slice(0, 500),
      timestamp: Date.now()
    };
    io.to(user.room).emit("message", payload);
  });

  // Typing indicators
  socket.on("typing", (isTyping) => {
    const user = users.get(socket.id);
    if (!user) return;
    socket.to(user.room).emit("typing", { username: user.username, isTyping: !!isTyping });
  });

  // Disconnect
  socket.on("disconnect", () => {
    const user = users.get(socket.id);
    if (!user) return;
    const room = user.room;
    users.delete(socket.id);
    socket.to(room).emit("system", { text: `${user.username} left the room.` });
    io.to(room).emit("roomUsers", {
      room,
      users: getUsersInRoom(room),
      count: getUsersInRoom(room).length
    });
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`✅ Chat server running on http://localhost:${PORT}`);
});