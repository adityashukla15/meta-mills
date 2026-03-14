const express = require("express")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const cookieParser = require("cookie-parser")

const authRoutes = require("./routes/auth.routes")
const dataRoutes = require("./routes/data.routes")
const factoryRoutes = require('./routes/factory.routes')
const aiESGRoutes = require("./routes/aiesg.routes");



dotenv.config()

const app = express()

// connect database
connectDB()

// middlewares
app.use(express.json())
app.use(cookieParser())

// routes
app.use("/api/auth", authRoutes)
app.use("/api/data", dataRoutes)
app.use("/api/factory", factoryRoutes)
app.use("/api/ai", aiESGRoutes);
app.use('/api/data',dataRoutes)

module.exports = app