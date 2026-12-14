import  Mongoose from "mongoose"
import { config } from "dotenv"
config()

export const connectdb = async()=>{
    try {
        await Mongoose.connect(process.env.DB_URL)
        console.log("db is connected")
    } catch (error) {
        console.log("db is not connected",error)
    }
}