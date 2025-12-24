const express = require('express');
const app = express()
app.use(express.json());
const router = require('./routes/addbookRouter')

const connectDB = require('./config/db');

app.use("/",router)

connectDB().then(()=>{
    console.log("db connected")
}).catch((err)=>{
    console.log("db connection failed", err)
})

app.listen(3000,()=>{
    console.log("server started")

})