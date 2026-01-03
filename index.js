import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import dotenv from "./configs/dotenv.js";
import router from "./routers/index.js";
import db from "./configs/db.js";


const app = express();

const port = dotenv.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(bodyParser.json());
app.set("view engine", "ejs");
app.use(express.static('public'));

app.use('/',router);

app.listen(port,(error) => {
    if(!error){
        console.log("Server Started.");
        console.log("http://localhost:"+port);
    } else {
        console.log(error.message);
    }
})