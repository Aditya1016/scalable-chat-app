import { describe, test, expect } from "bun:test";
import dotenv from "dotenv";
dotenv.config();

const BACKEND_URL = `ws://localhost:${process.env.PORT}`;

describe("Chat application", () => {
  test("Message sent from room1 reahces anpther participant in room 1", async () => {
    const ws1 = new WebSocket(BACKEND_URL);
    const ws2 = new WebSocket(BACKEND_URL);

    // make sure the sockes are connected

    await new Promise<void>((resolve, _) => {
      let count = 0;
      ws1.onopen = () => {
        count++;
        if (count == 2) {
          resolve();
          console.log("Resolved")
        }
      };

      ws2.onopen = () => {
        count++;
        if (count == 2) {
          resolve();
          console.log("Resolved")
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

    await new Promise<void>((resolve) => {
      ws2.onmessage = ({data}) => {
        const parsedData = JSON.parse(data);
        expect(parsedData.type === "chat");
        expect(parsedData.message === "Hi there");
        resolve()
      };

      ws1.send(
        JSON.stringify({
          type: "chat",
          room: "Room 1",
          message: "Hi there",
        })
      );

      console.log("sent")
    });
  });
});
