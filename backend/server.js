const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

// initialize socketIo and attach with server
const io = socketIo(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || ["http://localhost:5173", "http://localhost:3000"],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const users = new Set();

io.on("connection", (socket) => {
  console.log("A user is now connected");

  // handle users when they will join the chat
  socket.on("join", (username) => {
    users.add(username);
    socket.username = username;

    // broadcast to all users that a new user has joined
    io.emit("userJoined", username);

    // Send the updated user list to all clients
    io.emit("userList", Array.from(users));
  });

  // handle incoming messages
  socket.on("chatMessage", (message) => {
    // broadcast the message to all connected users
    io.emit("chatMessage", message);
  });

  // handle user disconnection
  socket.on("disconnect", () => {
    console.log("User is disconnected");

    users.forEach((user) => {
      if (user === socket.username) {
        users.delete(user);

        io.emit("userLeft", user);

        io.emit("userList", Array.from(users));
      }
    });
  });
});

server.listen(PORT, () => {
  console.log("Sever is running on PORT 3000");
});
