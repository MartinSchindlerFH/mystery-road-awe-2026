import { WebSocket } from "ws";

export class Db {
  presences: Set<Participant>;
  bookmarks: Set<string>;

  constructor() {
    this.presences = new Set<Participant>();
    this.bookmarks = new Set<string>();
  }

  toParticipant(sender: WebSocket): Participant {
    return this.presences
      .keys()
      .filter((p) => p.socket === sender)
      .toArray()[0];
  }
}

export type Participant = {
  name: string;
  socket: WebSocket;
};
