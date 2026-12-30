import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import morgan from "morgan"
import { connectDB } from "./config/db.js"
import router from "./routes/auth.routes.js"

dotenv.config()


const app=express()

app.use(cors())
app.use(morgan('dev'))

const PORT = process.env.PORT||5000

app.get("/",(req,res)=>{
  res.send("auth service is up")
})

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/",router)
app.listen(PORT,()=>{
   connectDB()
    console.log(`server is running at ${PORT}`)
})