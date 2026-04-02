//Connect to the server
const socket = io("http://localhost:3000");

// Handle connection
socket.on('connect', () => {
    console.log('Connected to server! ID:', socket.id);
    
    // Join a room
    socket.emit('join-room', 'general');
});

// Create a function we can call from the browser console
window.sendMessage = function(text) {
    socket.emit('send-message', { room: 'general', text: text });
};

//Listen for incoming messages
socket.on('receive-message', (message) => {
    console.log(`${message.sender}: ${message.text}`);
});