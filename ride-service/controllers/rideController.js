import RideModel from '../models/rideModel.js';

export const createRide = async (req, res) => {

    try {

        const ride = new RideModel({...req.body, driverId: req.user.id});
        await ride.save();
        res.status(201).json({message: "Your ride is booked successfully", ride});

    } catch (error) {
        
        console.log(error.message);
        res.status(400).json({ error: error.message });

    }
};

export const searchRide = async (req, res) => {

    try {

        const {source, destination, date} = req.query;
        const rides = await RideModel.find({
            "source.address": new RegExp(source, 'i'),
            "destination.address": new RegExp(destination, "i"),
            departureTime: {
                $gte: new Date(date),
                $lt: new Date(new Date(date).getTime() + 24 *60 * 60 * 1000)
            },
            status: 'scheduled',
            seatsAvailable: {$gt: 0}
        });
        res.json(rides);
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json(error.message);
    }
};


export const bookRide = async (req, res) => {

    try {

        const ride = await RideModel.findById(req.params.rideId);
        const {seatsRequested} = req.body;
        
        if (!ride || ride.status !== 'scheduled') {
            return res.status(400).json({error: "Ride not available"});
        }

        if (ride.seatsAvailable < seatsRequested) {
            return res.status(400).json({error: "Not enough seats"});
        }

        ride.passengers.push({
            userId: req.user.id,
            seatsBooked: seatsRequested
        });

        ride.seatsAvailable -= seatsRequested;

        await ride.save();
        res.json({ message: 'Ride booked successfully', ride });
    
    } catch (error) {
        res.status(500).json({ error: err.message });        
    }
};

export default cancelBooking = async (req, res) => {

    try {

        const ride = await RideModel.findById(req.params.rideId);
        const passenger = ride.passengers.find(p => p.userId === req.user.id);

        if (!passenger || passenger.bookingStatus === 'cancelled') {
            return res.status(404).json({ error: 'Booking not found' });
        }
        
        passenger.bookingStatus = 'cancelled';
        ride.seatsAvailable += passenger.seatsBooked;

        await ride.save();

        res.json({ message: 'Booking cancelled', ride });

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ error: error.message });
    }
};

export const updateStatus = async (req, res) => {

    try {

        const { status } = req.body;
        const ride = await RideModel.findById(req.params.rideId);

        if (ride.driverId !== req.user.id) {
            return res.status(403).json({ error: 'Only the driver can update the ride status' });
        }

        ride.status = status;
        await ride.save();
        res.json({ message: 'Ride status updated', ride });
        
    } catch (error) {
        
        res.status(500).json({ error: err.message });

    }
};
