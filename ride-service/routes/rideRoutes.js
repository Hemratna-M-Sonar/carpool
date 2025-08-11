import express from 'express';
import {createRide, searchRide, bookRide, cancelBooking, updateStatus} from "../controllers/rideController.js";
import {authenticate} from "../middleware/auth.js";

const router = express.Router();

router.post('/', authenticate, createRide);
router.get('/search', searchRide);
router.post('/:rideId/book', authenticate, bookRide);
router.delete('/:rideId/bookings', authenticate, cancelBooking);
router.patch('/:rideId/status', authenticate, updateStatus);

export default router;