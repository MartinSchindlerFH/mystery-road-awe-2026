import { WebSocketServer } from "ws";

const API_URL = "http://localhost:3000";

const app = new WebSocketServer({ port: 3001 });

app.on("connection", async (socket) => {
  socket.on("error", console.error);
  socket.on("message", (message) => {
    console.log(JSON.parse(message.toString()));
  });
  socket.on("close", () => {
    console.log("CLOSED");
  });
  socket.send('{message:"server hello"}');
});

console.log(`WebSocket server started on port 3001!`);
