import { beforeAll, describe } from "bun:test";
import dotenv from "dotenv";
dotenv.config();

const BACKEND_URL = `ws://localhost:${process.env.PORT}`;

describe("Chat application", () => {
  test("Message sent from room1 reahces anpther participant in room 1", async () => {
    const ws1 = new WebSocket(BACKEND_URL);
    const ws2 = new WebSocket(BACKEND_URL);

    // make sure the sockes are connected

    await new Promise<void>((resolve, reject) => {
      let count = 1;
      ws1.onopen = () => { 
        count++;
        if(count == 2){
            resolve();
        }
      };

      ws2.onopen = () => {
        count++;
        if(count == 2){
            resolve();
        }
      };
    });

    ws1.send(
      JSON.stringify({
        type: "join-room",
        room: "Room 1",
      })
    );

    ws2.send(
      JSON.stringify({
        type: "join-room",
        room: "Room 1",
      })
    );
  });
});
