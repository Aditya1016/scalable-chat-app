import {WebSocketServer, WebSocket} from 'ws'

import dotenv from 'dotenv'
dotenv.config();

interface Room {
    sockets: WebSocket[]
}

const rooms: Record<string, Room> = {}

const wss = new WebSocketServer({port: Number(process.env.PORT!)})

wss.on('connection', (ws) => {
    ws.on('error', (err) => {
        console.error('error: ', err);
    })
    ws.on('message', (msg) => {
        console.log('rcvd msg: ', msg)
    })
    ws.send('something')
})