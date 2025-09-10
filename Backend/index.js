import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import postRoutes from "./routes/postRoutes.js"

const app= express();
dotenv.config();
app.use(cors());
connectDb();

app.use(express.json())
app.use("/api/auth",authRoutes);
app.use("/api/post",postRoutes)

const PORT = process.env.PORT || 3000

app.listen((PORT),()=>{
    console.log(`Server listening on port ${PORT}`)
})