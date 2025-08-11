import razorpay from '../config/razorpay.js';
import Payment from '../models/Payment.js';
import crypto from 'crypto';

export const createOrder = async (req, res) => {
  try {
    const { userId, rideId, amount } = req.body;

    const options = {
      amount: amount * 100, // convert to paise
      currency: 'INR',
      receipt: `receipt_${rideId}_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    const payment = new Payment({
      userId,
      rideId,
      amount,
      razorpayOrderId: order.id,
    });

    await payment.save();

    res.status(201).json({ orderId: order.id, amount: order.amount, currency: order.currency });
  } catch (err) {
    res.status(500).json({ message: 'Order creation failed', error: err.message });
  }
};

export const verifyPayment = async (req, res) => {
  const { razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;

  const generatedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_SECRET)
    .update(razorpayOrderId + '|' + razorpayPaymentId)
    .digest('hex');

  if (generatedSignature === razorpaySignature) {
    await Payment.findOneAndUpdate(
      { razorpayOrderId },
      { status: 'paid', razorpayPaymentId }
    );
    res.json({ message: 'Payment verified successfully' });
  } else {
    res.status(400).json({ message: 'Invalid signature' });
  }
};
