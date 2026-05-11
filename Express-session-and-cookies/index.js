import express from "express";
import logMiddleware from "./middleware/logger.middleware.js";
import session from "express-session";
import parser from "cookie-parser";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  session({
    secret: "mysecret",
    saveUninitialized: false,
    resave: false,
    cookie: { 
        maxAge: 1000 * 60 * 60 * 24 //1day 
    },
  }),
);

app.use(cookieParser("codesnippit"));

const PORT = 8080;

app.get("/", logMiddleware, (req, res) => {
   console.log(req.session);
   console.log(req.session.id);
   
  res.send("Hello World");
});

app.listen(PORT, (req, res) => {
  console.log(`App is running at http://localhost:${PORT}`);
});
