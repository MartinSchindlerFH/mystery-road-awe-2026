import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import * as React from "react";
import { ClientMessage, ServerMessage } from "../../common/types";

// Inspired and partially using code from https://websocket.org/guides/frameworks/react/

type ConnectionStatus = "Connected" | "Disconnected" | "Reconnecting...";

type CollaborationContextValue = {
  connectionState: ConnectionStatus;
  ownUsername: string;
  connectedUsers: Set<string>;
  bookmarkIds: Set<string>;
  toggleBookmark: (id: string) => void;
};

export const CollaborationContext =
  createContext<CollaborationContextValue | null>(null);

export function CollaborationContextProvider({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) {
  const [connectionState, setConnectionState] =
    useState<ConnectionStatus>("Disconnected");
  const [ownUsername, setOwnUsername] = useState<string>("");
  const [connectedUsers, setConnectedUsers] = useState<Set<string>>(new Set());
  const [bookmarkIds, setBookmarkIds] = useState<Set<string>>(new Set());

  const { send } = initWebSocket(
    url,
    setConnectionState,
    setOwnUsername,
    setConnectedUsers,
    setBookmarkIds,
  );

  function toggleBookmark(evidenceId: string) {
    send({
      type: "toggle-bookmark",
      evidenceId: evidenceId,
    } as ClientMessage);
  }

  return (
    <CollaborationContext.Provider
      value={{
        connectionState,
        ownUsername,
        connectedUsers,
        bookmarkIds,
        toggleBookmark,
      }}
    >
      {children}
    </CollaborationContext.Provider>
  );
}

function initWebSocket(
  url: string,
  setConnectionState: React.Dispatch<React.SetStateAction<ConnectionStatus>>,
  setOwnUsername: React.Dispatch<React.SetStateAction<string>>,
  setConnectedUsers: React.Dispatch<React.SetStateAction<Set<string>>>,
  setBookmarkIds: React.Dispatch<React.SetStateAction<Set<string>>>,
) {
  const wsRef = useRef<WebSocket | null>(null);
  const attemptRef = useRef(0);

  const connect = useCallback(() => {
    const socket = new WebSocket(url);
    wsRef.current = socket;

    console.log(`init websocket ${socket}`);

    socket.onopen = () => {
      attemptRef.current = 0;

      // Request current bookmark state; the response is handled by the message handler
      send({
        type: "request-state",
      } as ClientMessage);

      setConnectionState("Connected");
    };

    socket.onmessage = (event) => {
      console.log(event.data.toString());

      handleServerMessage(
        JSON.parse(event.data.toString()) as ServerMessage,
        setOwnUsername,
        setConnectedUsers,
        setBookmarkIds,
      );
    };

    socket.onclose = (event) => {
      if (event.code !== 1000 && attemptRef.current < 2) {
        setConnectionState("Reconnecting...");
        setTimeout(() => {
          attemptRef.current += 1;
          connect();
        }, 4 * 1000);
      } else {
        setConnectionState("Disconnected");
      }
    };

    // Close on error
    socket.onerror = () => socket.close();
  }, [
    url,
    setConnectionState,
    setOwnUsername,
    setConnectedUsers,
    setBookmarkIds,
  ]);

  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close(1000, "hook cleanup");
    };
  }, [connect]);

  const send = useCallback((data: ClientMessage) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data));
    }
  }, []);

  return { send, wsRef };
}

function handleServerMessage(
  message: ServerMessage,
  setOwnUsername: React.Dispatch<React.SetStateAction<string>>,
  setConnectedUsers: React.Dispatch<React.SetStateAction<Set<string>>>,
  setBookmarkIds: React.Dispatch<React.SetStateAction<Set<string>>>,
) {
  switch (message.type) {
    case "welcome":
      setOwnUsername(message.name);
      break;
    case "workspace-state":
      setBookmarkIds(new Set(message.bookmarks));
      break;
    case "bookmarks-updated":
      setBookmarkIds(new Set(message.bookmarks));
      break;
    case "presence-updated":
      setConnectedUsers(new Set(message.names));
      break;
  }
}
