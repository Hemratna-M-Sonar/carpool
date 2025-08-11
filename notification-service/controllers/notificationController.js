import axios from 'axios';
import NotificationModel from '../models/notificationModel.js';
import sendEmail from '../services/emailService.js';

export const createNotification = async (req, res) => {
    const { userId, type, message, email } = req.body;
    try {
        
        const notification = new NotificationModel({
            userId, type, message
        });

        await notification.save();

        if (type == 'email' && email) {
            await sendEmail(email, 'New notification', message);
        }

        res.status(201).json({data: notification});

    } catch (error) {
        
        console.log(error.message);
        res.status(500).json({error: `Server error: ${error.message}`});

    }
};

export const getUserNotification = async (req, res) => {
    try {
        
        const notification = await NotificationModel.find({userId: req.params.userId});
        res.status(200).json(notification);

    } catch (error) {
        res.status(500).json({error: `Server error: ${error.message}`});
    }
}