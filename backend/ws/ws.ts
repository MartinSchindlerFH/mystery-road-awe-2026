import { IncomingMessage, Server, ServerResponse } from "node:http";
import { WebSocketServer } from "ws";
import { handleError, handleMessage } from "./messageHandler";
import {
  closeConnection,
  initializeConnection,
  validateMessage,
} from "./connection";
import { Db } from "./db";
import fs from "node:fs/promises";

const database = new Db();
let valid_bookmarks: string[] | null = null;

export function addBookmarkWebsocket(
  httpServer: Server<typeof IncomingMessage, typeof ServerResponse>,
) {
  const wss = new WebSocketServer({ server: httpServer });

  wss.on("connection", async (socket) => {
    const sender = initializeConnection(database, socket);

    if (!valid_bookmarks) valid_bookmarks = await fetchValidBookmarkValues();

    try {
      socket.on("message", async (data) => {
        try {
          handleMessage(
            database,
            validateMessage(data.toString(), valid_bookmarks as string[]),
            sender,
          );
        } catch (error) {
          handleError(error);
        }
      });

      socket.on("error", (err) => {
        handleError(err);
      });
    } catch (error) {
      handleError(error);
    }

    socket.on("close", () => {
      closeConnection(database, sender);
    });
  });
}

async function fetchValidBookmarkValues(): Promise<string[]> {
  const contents = await fs.readFile(
    "./backend/api/data/evidence.json",
    "utf8",
  );

  return JSON.parse(contents).map((x: any) => x.id);
}
