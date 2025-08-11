import express from 'express';
import dotenv from 'dotenv';

const app = express();
dotenv.config();

const port = process.env.PORT || 5002;

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})