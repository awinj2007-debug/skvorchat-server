const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.get("/", (req, res) => {
  res.send("Skvorchat server is running 🚀");
});

io.on("connection", (socket) => {
  console.log("Пользователь подключился:", socket.id);

  socket.on("sendMessage", (data) => {
    console.log("Сообщение:", data);
    io.emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("Пользователь отключился:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log("Сервер запущен на порту " + PORT);
});