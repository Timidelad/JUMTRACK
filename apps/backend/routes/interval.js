import express from 'express';
const router = express.Router();
import Tracking from '../models/tracking.js';
import verifyJWT from '../middlewares/verifyJWT.js';

router.put('/', verifyJWT, async (req, res) => {
    const trackingId = req.body.trackingId;
    const interval = req.body.interval;
    if (!trackingId) {
        return res.status(400).json({
            success: false,
            message: "unable to set interval"
        })
    }

    try {
        const tracking = await Tracking.findById(trackingId);
        if (!tracking) {
            return res.status(404).json({
                success: false,
                message: "unable to set interval"
            })
        }
        tracking.interval = interval;
        await tracking.save();
        return res.status(200).json({
            success: true,
            message: "Interval set successfully"
        })
    } catch (error) {
        console.error("Error while setting interval", error)
        return res.status(500).json({
            success: false,
            message: "Error while setting interval"
        })
    }
})

export default router