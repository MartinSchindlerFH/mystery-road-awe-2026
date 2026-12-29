import { ClientMessage } from "../../common/types";
import { Db, Participant } from "./db";
import { broadcast, send } from "./connection";

export function handleMessage(
  db: Db,
  message: ClientMessage,
  sender: Participant,
) {
  switch (message.type) {
    case "toggle-bookmark":
      console.log(`toggle bookmark ${message.evidenceId}`);
      if (db.bookmarks.has(message.evidenceId))
        db.bookmarks.delete(message.evidenceId);
      else db.bookmarks.add(message.evidenceId);

      broadcast(db.presences.keys().toArray(), {
        type: "bookmarks-updated",
        bookmarks: db.bookmarks.keys().toArray(),
      });

      break;
    case "request-state":
      send(sender.socket, {
        type: "workspace-state",
        bookmarks: db.bookmarks.keys().toArray(),
      });
      break;
  }
}

export function handleError(err: unknown) {
  console.error(err);
}
