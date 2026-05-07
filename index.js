// cors,dotenv from config,express
require('dotenv').config();
const express=require('express');
const cors=require('cors');
// import db and route
require('./config/db')
const route=require('./routes/routing');

// create server-using method-call express()

const cookPediaServer=express();
cookPediaServer.use(cors());
cookPediaServer.use(express.json());
cookPediaServer.use(route);
cookPediaServer.use('/uploads',express.static('./uploads'))
const PORT=3000
cookPediaServer.listen(PORT,()=>
{
    console.log("cookpedia server started.....waiting for client request");
})

cookPediaServer.get("/",(req,res)=>
{
    res.status(200).send("cookpedia server started.....waiting for client request")
})