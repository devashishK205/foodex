import mongoose from "mongoose"
import dns from "node:dns"

// Use public DNS to prevent Windows querySrv ECONNREFUSED errors with MongoDB Atlas
try {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
    // ignore if restricted
}

const connectDb=async()=>{
 try {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("Db connected")
 } catch (error) {
    console.log("Db error:", error.message)
 }
}

export default connectDb