import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import morgan from "morgan"

dotenv.config()


const app=express()

app.use(cors())
app.use(morgan('dev'))

const PORT = process.env.PORT||5000

app.get("/",(req,res)=>{
  res.send("auth service is up")
})

app.listen(PORT,()=>{
    console.log(`server is running at ${PORT}`)
})