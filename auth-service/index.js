import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/db.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRoutes from './routes/authRoutes.js';


dotenv.config();

const app = express();

const port = process.env.PORT || 5000;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.use(express.json())
app.use(cookieParser())
app.use('/users', userRoutes);

connectDB();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
