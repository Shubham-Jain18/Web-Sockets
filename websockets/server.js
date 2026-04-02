const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer,{
    cors: {
    origin: "*"
  }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Joining a room
  socket.on('join-room', (roomName) => {
    socket.join(roomName);
    console.log(`User joined room: ${roomName}`);
  });
  socket.on('send-message', (data) => {
    io.to(data.room).emit('receive-message', {
      sender: socket.id,
      text: data.text
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

httpServer.listen(3000, () => {
  console.log('Server running on port 3000');
});