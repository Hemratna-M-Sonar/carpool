import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import rideRoutes from "./routes/rideRoutes.js";
import connectDB from './db/db.js';

dotenv.config();

const app = express();

const port = process.env.PORT || 5001;
connectDB();

app.use(express.json());
app.use(cookieParser());
app.use('api/rides', rideRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})