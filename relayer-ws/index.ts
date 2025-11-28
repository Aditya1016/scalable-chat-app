import {WebSocketServer, WebSocket} from 'ws'

import dotenv from 'dotenv'
dotenv.config();

interface Room {
    sockets: WebSocket[]
}

const rooms: Record<string, Room> = {
    
}

const wss = new WebSocketServer({port: Number(process.env.PORT!)})

wss.on('connection', (ws) => {
    ws.on('error', (err) => {
        console.error('error: ', err);
    })
    ws.on('message', (data: string) => {
        const parsedData = JSON.parse(data);
        if(parsedData.type === "join-room"){
            const room = parsedData.room;
            if(!rooms[room]){
                rooms[room] = {
                    sockets: []
                }
            }
            rooms[room].sockets.push(ws);
        }
        else if(parsedData.type === "chat"){
            const room = parsedData.room;
            rooms[room]?.sockets.map(socket => socket.send(data));
        } 
    })
    // ws.send('something')
})