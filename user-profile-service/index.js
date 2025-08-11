import express from "express";
// import bodyParser from "body-parser";
import cors from "cors";
import dotenv from 'dotenv';
import profileRoutes from "./routes/profileRoutes.js";
import connectDB from "./db/db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5003;

app.use("/api/profile", profileRoutes);

connectDB();

app.listen(port, ()=> {
    console.log(`Server running on port ${port}`);
})