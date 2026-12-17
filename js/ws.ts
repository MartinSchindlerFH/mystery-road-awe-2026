export function testWs(): void {
  const socket = new WebSocket("ws://localhost:3001");

  socket.addEventListener("open", () => {
    console.log("OPEN");
    socket.send(JSON.stringify({ type: "session.join" }));
  });

  socket.addEventListener("message", (event) => {
    console.log(event.data);
  });

  socket.addEventListener("close", () => {
    console.log("closed");
  });

  socket.addEventListener("error", (e) => {
    console.log(`error: ${e}`);
  });
}
