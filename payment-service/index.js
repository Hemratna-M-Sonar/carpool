import express from 'express';
import paymentRoutes from './routes/paymentRoutes.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

const app = express();
dotenv.config();

app.use(express.json());
app.use('/api/payments', paymentRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('Mongo error:', err));

const PORT = process.env.PORT || 5004;

app.listen(PORT, () => {
  console.log(`Payment service running on port ${PORT}`);
});
