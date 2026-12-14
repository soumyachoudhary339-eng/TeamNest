import express from "express"
import { config } from "dotenv"
config()
import cors from "cors"
import authRouter from "./src/routes/authRoute.js"
import { connectdb } from "./src/config/db.js"
import cookieParser from "cookie-parser"
connectdb()
const app = express()
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser())
app.use(express.json())

app.use("/api", authRouter)

const port = process.env.PORT
app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})