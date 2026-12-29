import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import proxy from "express-http-proxy";


dotenv.config();


const app = express();
app.use(cookieParser());

app.use(cors());
app.use(express.json());

app.use("/api/auth",proxy(process.env.AUTH_SERVICE_URL as string))
console.log(`${process.env.AUTH_SERVICE_URL}`)

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});