import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/db.config.js";


import userRouter from "./routes/user.routes.js"

dotenv.config();

const app = express();
connectDB();

app.use("/api/v1/user", userRouter)


app.listen(process.env.PORT, ()=> {
    console.log(`Server running on port ${process.env.PORT}`);
})