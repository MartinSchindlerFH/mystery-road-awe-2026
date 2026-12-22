import { IncomingMessage, Server, ServerResponse } from "node:http";
import { WebSocketServer } from "ws";

export function addBookmarkWebsocket(
  httpServer: Server<typeof IncomingMessage, typeof ServerResponse>,
) {
  const wss = new WebSocketServer({ server: httpServer });

  wss.on("connection", async (socket) => {
    console.log("Client connected");
    try {
      socket.on("message", async (data) => {
        console.log("Received message", data.toString());
      });
    } catch (error) {
      console.log(error);
    }

    socket.on("close", () => {
      console.log("Client disconnected");
    });
  });
}
