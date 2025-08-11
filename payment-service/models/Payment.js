import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  rideId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  status: { type: String, default: 'created' }, // created, paid, failed
}, { timestamps: true });

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
