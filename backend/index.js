import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import connectDb from './config/db.js'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.routes.js'
import cors from "cors"
import userRouter from './routes/user.routes.js'
import shopRouter from './routes/shop.routes.js'
import itemRouter from './routes/item.routes.js'
import orderRouter from './routes/order.routes.js'
import paymentRouter from './routes/payment.routes.js'

const app = express()
const port = process.env.PORT || 5000
app.use(cors({
    origin: [
        process.env.FRONTEND_URL, 
        "https://foodex-red.vercel.app",
        "http://localhost:5173", 
        "http://localhost:5174", 
        "http://localhost:5175"
    ].filter(Boolean),
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/shop", shopRouter)
app.use("/api/item", itemRouter)
app.use("/api/order", orderRouter)
app.use("/api/payment", paymentRouter)

// Root API Health Check
app.get("/", (req, res) => {
    res.status(200).json({
        message: "FooDeX Backend API is running",
        status: "Healthy",
        timestamp: new Date().toISOString()
    });
});


app.listen(port, () => {
    connectDb()
    console.log(`server started at ${port}`)
})