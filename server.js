const WebSocket = require('ws');

// Créer un serveur WebSocket sur le port 3000
const wss = new WebSocket.Server({ port: 3000 });

console.log("Serveur WebSocket démarré sur ws://localhost:3000");

// Quand un client se connecte
wss.on('connection', (ws) => {
    console.log("Un client est connecté");

    // Envoyer un message au client
    ws.send("Bienvenue sur le serveur WebSocket 🚀");

    // Quand le serveur reçoit un message
    ws.on('message', (message) => {
        console.log("Message reçu :", message.toString());

        // Répondre au client
        ws.send("Serveur a reçu : " + message);
    });

    // Quand le client se déconnecte
    ws.on('close', () => {
        console.log("Client déconnecté");
    });
});
