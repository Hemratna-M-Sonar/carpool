import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
    driverId: {
        type: String,
        required: true
    },
    source: {
        address: { type: String },
        coordinates: {
            lat: Number,
            long: Number
        }
    },
    destination: {
        address: { type: String },
        coordinates: {
            lat: Number,
            long: Number
        }
    },
    departureTime: { type: Date, required: true},
    seatsAvailable: { type: Number, required: true},
    pricePerSeat: { type: Number, required: true},
    status: {
        type: String,
        enum: ['scheduled', 'ongoing', 'completed', 'cancelled'],
        default: 'scheduled'
    },
    passengers: [{
        userId: String,
        seatsBooked: Number,
        bookingStatus: {
        type: String,
        enum: ['booked', 'cancelled'],
        default: 'booked'
        }
    }],
    createdAt: { type: Date, default: Date.now }
});

const RideModel = mongoose.model("Ride", rideSchema);

export default RideModel;