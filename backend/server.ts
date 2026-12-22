import express, { Application } from "express";
import cors from "cors";
import { addStaticDataApi } from "./api/api";
import { addBookmarkWebsocket } from "./ws/ws";
import { createServer } from "http";

const app: Application = express();
// Required for sharing one port with the WebSocket according to https://websocket.org/guides/frameworks/express/
const server = createServer(app);

app.use(cors({ origin: true }));

addStaticDataApi(app);
addBookmarkWebsocket(server);

server.listen(3000, () => console.log(`Server started on port 3000!`));
