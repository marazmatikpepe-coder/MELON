const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "http://localhost:3000" } });

// Подключение к MongoDB
mongoose.connect("mongodb://localhost:27017/melonDB");

// Настройка загрузки файлов (фото, видео, файлы)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Socket.io (Сообщения и Звонки)
io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);

  socket.on("join_room", (data) => socket.join(data));

  // Отправка сообщения
  socket.on("send_message", (data) => {
    socket.to(data.room).emit("receive_message", data);
  });

  // Логика звонка (WebRTC signaling)
  socket.on("call_user", (data) => {
    socket.to(data.userToCall).emit("call_user", { signal: data.signalData, from: data.from });
  });

  socket.on("answer_call", (data) => {
    io.to(data.to).emit("call_accepted", data.signal);
  });
});

// API Routes (пример регистрации)
const User = require("./models/User");
app.post("/api/register", async (req, res) => {
  const { username, firstName, lastName, password } = req.body;
  try {
    const user = await User.create({ username, firstName, lastName, password });
    res.json(user);
  } catch (e) {
    res.status(500).json({ error: "Username taken or error" });
  }
});

// Поиск по юзернейму
app.get("/api/search", async (req, res) => {
  const { q } = req.query;
  const users = await User.find({ username: { $regex: q, $options: "i" } });
  res.json(users);
});

server.listen(3001, () => console.log("Melon Server running on 3001"));