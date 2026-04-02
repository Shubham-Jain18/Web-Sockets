# WebSocket Implementation

A minimal, room-based chat system built to understand the fundamentals of WebSockets using Socket.IO.

---

## 1. What are WebSockets?

WebSockets are a communications protocol providing **full-duplex** (two-way) communication channels over a single, persistent TCP connection. 

Unlike HTTP, which is "stateless" and requires the client to always initiate a request to get data, WebSockets allow the server to push data to the client at any time. This makes them ideal for real-time applications like chat, gaming, and live financial feeds.

---

## 2. Protocol Trade-offs

| Feature | HTTP Polling | Server-Sent Events (SSE) | WebSockets |
| :--- | :--- | :--- | :--- |
| **Direction** | Unidirectional (Client -> Server) | Unidirectional (Server -> Client) | **Bidirectional** (Both ways) |
| **Connection** | Opens/Closes frequently | Persistent | **Persistent** |
| **Latency** | High (waiting for next poll) | Low | **Lowest** |
| **Best For** | Non-urgent updates | Live news, stock tickers | **Chat, Gaming, Collaboration** |
---


WebSockets provide persistent, full-duplex communication but introduce high complexity, stateful server management, and scaling difficulties compared to HTTP. Key downsides include lack of automatic reconnection, susceptibility to proxy/firewall interference, and increased resource consumption due to maintaining open connections, making them inefficient for rare data updates. 

## 3. Code Overview

### Server-side (`server.js`)
The server acts as the central "Hub" or "Reflector":
* **`io.on('connection')`**: Listens for the initial handshake and assigns a unique ID to the client.
* **`socket.join(roomName)`**: Places a specific connection into a virtual "bucket" or room.
* **`io.to(room).emit()`**: Targets only the users in a specific room, ensuring messages don't leak to other channels.

### Client-side (`client.js` & `index.html`)
The client handles the user interface and outgoing signals:
* **CDN Link**: Loads the Socket.IO library into the browser so the `io` function is globally available.
* **`socket.emit()`**: Actively sends data to the server (e.g., joining a room or sending a message string).
* **`socket.on()`**: Passively listens for the server's broadcast to update the UI (or console) in real-time.

---

## 4. Setup and Execution

### Step 1: Install Dependencies
Open your terminal in the project folder and run:
```bash
npm install express socket.io
```
### Step 2: Start the Server
Run the server file using Node.js:

```bash
node server.js
```
Expected output: server listening on port 3000

### Step 3: Launch the Clients
Open your index.html file in a web browser.

Open a second tab or window with the same index.html file.

Open the Developer Tools (F12) in both tabs and go to the Console.

## 5. How to Test
In Tab 1 console, type:
sendMessage("Hello from Tab 1")

Look at Tab 2 console. You will see the message appear instantly with the unique ID of the sender.

Observe the Server Terminal. It will log every connection, room entry, and disconnection.