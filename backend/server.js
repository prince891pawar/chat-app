import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
 
app.listen(2000, () => {
    console.log("Server is running on port 2000"); 
})

app.use(cors());
app.use(express.json());  