// import express from 'express';
// import fs from "fs";
// import path from "path";

// const app = express();
// app.use(express.json());

// const PORT = 8080;

// app.listen(PORT, (req, res) => {
//     console.log(`Server running on Port: ${PORT}`)
// })

import express from "express";
import userRouter from "./routes/user.routes.js";

const app = express();

app.use("/api/v1/users" , userRouter);


app.get("/" ,  (req, res) => {
    res.send("Hello World");
});



app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

