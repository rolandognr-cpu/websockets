import { WebSocketServer } from 'ws';


const server = new WebSocketServer({ port: 8080 });

server.on('connection', (socket) =>  {
    console.log("A user connected")

    socket.on('error', console.error);

    socket.on('message', (message) => {
        const text = message.toString()
        console.log('received:', text);
        server.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(text)
            }
        })
  });

  //ws.send('something');



});