const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors:{
        origin: "*",
    }
})

const users = {};
const groups = {};

io.on('connection', (socket)=>{
    console.log('a user connected: ' + socket.id);

    //handle user joining
    socket.on('join_user', (userId)=>{
        userId = userId.user_id;
        users[userId] = socket.id;
        socket.userId = userId;
        console.log(`User ${userId} joined with socket ID ${socket.id}`);
        console.log(users)
    })





    //handle disconnection
    socket.on('disconnect', ()=>{
        console.log('user disconnected: ' + socket.id);
        delete users[socket.userId];
    })
})



const PORT = process.env.PORT || 3000;
server.listen(PORT, ()=>{
    console.log(`Server listening on port ${PORT}`);
})