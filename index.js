import express from "express";
let app = express();
import mongoose from "mongoose";
import route from "./Routes/Routes.js";
// import {server} from "../Server/Controller/Controller.js"
import cors from "cors";
app.use(express.json());
app.use(cors());
let url = `mongodb://localhost:27017/Chat`;
let port = 3000;

import { Server } from "socket.io";
import { createServer } from "http";

export let server = createServer(app);
 export let io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  },
});
app.use(express.json());
app.use(cors());
let data2={}






io.on("connection", (socket) => {
  console.log("hello");

  console.log(socket.id);


  socket.on("user-join",(data)=>{
console.log(`user ${data}`);
data2[data]=socket.id

io.emit("list",data2)


  })

  socket.broadcast.emit("user",data2)
   

  socket.on("message",(data)=>{
    console.log("dhshshhshshsh");
    
    console.log(data);
    
    let a=data
    a.check="hogia"
    console.log("frontend");
    console.log(data2);
    
    let uae=data2[data.receiver]
   
  
    
    console.log(" socket id 22");
    io.to(uae).emit("rec",a)
console.log(uae);

  })

  socket.on("disconnect",()=>{

    console.log(`user disconnect id ${socket.id}`);
    console.log("data2");
    
    console.log(data2);
    
     const userId = Object.keys(data2).find(id => data2[id] === socket.id);
console.log(userId);


    if (userId) {
      delete data2[userId];  // Mark user offline
      console.log(`User ${userId} disconnected`);
      console.log(data2);
      
  // io.emit("list",data2)
       io.emit("user-offline", userId);
    }
  });
//       delete data2[socket.id]
// console.log(data2);

      // io.emit("list",data2)
  




});

mongoose
  .connect(url)
  .then(() => {
    console.log("connected");
    server.listen(port, () => {
      console.log(`port number ${port}`);
    });
  })
  .catch((error) => {});

app.use("/", route);
