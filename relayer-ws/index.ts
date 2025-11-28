import {WebSocketServer, WebSocket} from 'ws'

const servers: WebSocket[] = []

const wss = new WebSocketServer({port: 3001})

wss.on('connection', (ws) => {
    ws.on('error', (err) => {
        console.error('error: ', err);
    })

    servers.push(ws);

    ws.on('message', (data: string) => {
        servers.map(socket => {
            socket.send(data);
        })
    })
    // ws.send('something')
})