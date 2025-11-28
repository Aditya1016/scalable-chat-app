import { WebSocketServer, WebSocket as WebSocketType } from "ws";

interface Room {
  sockets: WebSocketType[];
}

const PORT = 8081;

const rooms: Record<string, Room> = {};

const RELAYER_URL = "ws://localhost:3001";
const relayerSocket = new WebSocket(RELAYER_URL);

relayerSocket.onmessage = ({ data }) => {
  const parsedData = JSON.parse(data);
  if (parsedData.type === "chat") {
    const room = parsedData.room;
    rooms[room]?.sockets.map((socket) => socket.send(data));
  }
};

const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (ws) => {
    console.log("Ws running on port: ", PORT)
  ws.on("error", (err) => {
    console.error("error: ", err);
  });
  ws.on("message", (data: string) => {
    const parsedData = JSON.parse(data);
    if (parsedData.type === "join-room") {
      const room = parsedData.room;
      if (!rooms[room]) {
        rooms[room] = {
          sockets: [],
        };
      }
      rooms[room].sockets.push(ws);
    }

    if(parsedData.type === "chat"){
        relayerSocket.send(data);
    }
  });
  // ws.send('something')
});
