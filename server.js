const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

// Serve static files (frontend in /public folder)
app.use(express.static("public"));

// Handle socket connections
io.on("connection", socket => {
  console.log("A user connected");

  socket.on("chat message", msg => {
    io.emit("chat message", msg); // broadcast to everyone
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

// Use Render/Heroku PORT or fallback to 3000
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});