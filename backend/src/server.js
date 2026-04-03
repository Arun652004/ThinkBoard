import express from "express" //for this add type: module in package.json
// const express = require("express"); //this line and above mean same
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv"
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors"

dotenv.config();

const PORT = process.env.PORT || 5001;
const app = express();


app.use(cors({
    origin: "http://localhost:5173"
}));
//MIDDLEWARE
app.use(express.json());  //this middleware will parse JSON bodies: req.body
app.use(rateLimiter);


//our simple custom Middleware
// app.use((req,res,next) =>{
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next();
// })

app.use("/api/notes", notesRoutes)


// app.get("/api/notes", (req,res)=>{   //this is a small Api: what this does is...
//     res.send("you got 10 notes");//when you run localhost:5001/api/notes  you will go to a page 
//                                 //that will say the request
// });

// app.status(201).post("/api/notes", (req,res)=>{
//     res.send("your post created succesfully");
// });

// app.get("/api/notes", (req,res)=>{
//     res.send("you got 20 notes");
// });

// app.post("/api/notes", (req,res)=>{
//     res.status(201).json({message: "post created succesfully"})
// });

// app.put("/api/notes/:id", (req,res)=>{  //for post you need an id
//     res.status(200).json({message: "post updated succesfully"})
// });

// app.delete("/api/notes/:id", (req,res)=>{ //for this too id is required 
//     res.status(200).json({message: "post deleted succesfully"})
// });


connectDB().then(() => {
    app.listen(PORT, ()=>{
    console.log("Server started on PORT: ",PORT);
});
});

