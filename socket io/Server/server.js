import express from "express";
import { Server } from "socket.io";
import http from "http";

const app = express();
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("New user connected: ", socket.id);
});

io.on("disconnect", () => {
  console.log("Server disconnected");
});

app.get("/", (req, res) => {
  res.json({ message: "Server is running " });
});

const PORT = 3000;
httpServer.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
