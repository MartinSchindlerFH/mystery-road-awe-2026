import { Db, Participant } from "./db";
import { ClientMessage, ServerMessage } from "../../common/types";
import { WebSocket } from "ws";

export function send(clientSocket: WebSocket, message: ServerMessage) {
  clientSocket.send(JSON.stringify(message));
}

export function broadcast(session: Participant[], message: ServerMessage) {
  session.forEach((client) => {
    if (client.socket.readyState === WebSocket.OPEN)
      send(client.socket, message);
  });
}

export function initializeConnection(db: Db, sender: WebSocket) {
  const senderPresence: Participant = {
    name: `Investigator-${Math.floor(Math.random() * 100)}`,
    socket: sender,
  };
  db.presences.add(senderPresence);
  send(sender, {
    type: "welcome",
    name: senderPresence.name,
  });
  broadcast(db.presences.keys().toArray(), {
    type: "presence-updated",
    names: db.presences
      .keys()
      .map((x) => x.name)
      .toArray(),
  });

  console.log(`User ${senderPresence.name} connected`);
  return senderPresence;
}

export function closeConnection(db: Db, sender: Participant) {
  db.presences.delete(sender);

  broadcast(db.presences.keys().toArray(), {
    type: "presence-updated",
    names: db.presences
      .keys()
      .map((x) => x.name)
      .toArray(),
  });
  console.log("Client disconnected");
}

export function validateMessage(
  rawMessage: string,
  valid_bookmarks: string[],
): ClientMessage {
  if (rawMessage.length > 100)
    throw new Error(
      "Invalid message, ClientMessages can not be larger than 100 characters.",
    );
  const rawObject = JSON.parse(rawMessage);
  if (rawObject && rawObject instanceof Object)
    switch (rawObject.type) {
      case "request-state":
        break;
      case "toggle-bookmark":
        if (rawObject.evidenceId && rawObject.evidenceId.length > 0)
          if (valid_bookmarks.includes(rawObject.evidenceId)) break;
          else
            throw new Error(
              "'toggle-bookmark' message includes an invalid evidenceId.",
            );
        throw new Error(
          "'toggle-bookmark' message is missing a valid evidenceId.",
        );
      default:
        throw new Error("Unrecognized ClientMessage type.");
    }
  return rawObject as ClientMessage;
}
