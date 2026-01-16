const socket = new WebSocket("ws://localhost:8080");

socket.onerror = (error) => {
    console.log("WebSocket error:", error)
}

socket.onopen = () => {
       console.log("WebSocket connection established");
   }
socket.onmessage = (event) => {
    console.log('Message from server:', event.data);
}

socket.onclose = () => {
    console.log("WebSocket connection closed")
}

//socket.send("Hello from the browser")



