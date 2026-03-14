const express=require('express')
const connectDB=require('./config/db')
const dotenv = require("dotenv")
const cookieParser = require("cookie-parser")
dotenv.config()
const app=express()
connectDB()
app.use(express.json())
app.use(cookieParser())

module.exports=app