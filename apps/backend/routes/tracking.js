import express from 'express';
const router = express.Router();
import Tracking from '../models/tracking.js';
import verifyJWT from '../middlewares/verifyJWT.js';
import Product from '../models/product.js';

router.put('/', verifyJWT, async (req, res) => {
    const trackingId = req.body.trackingId;
    const value = req.body.status;
    if (!trackingId) {
        return res.status(400).json({
            success: false,
            message: "unable to pause tracking product"
        })
    }
    try {
        const tracking = await Tracking.findById(trackingId);
        if (!tracking) {
            return res.status(404).json({
                success: false,
                message: "unable to pause tracking product"
            })
        }
        tracking.active = value;
        await tracking.save();
        return res.status(200).json({
            success: true,
            message: "Tracking product paused successfully"
        })
    } catch (error) {
        console.error("Error while pausing tracking:", error);
        return res.status(500).json({
            success: false,
            message: "Error while pausing tracking product"
        })
    }
})

router.delete('/delete', verifyJWT, async (req, res) => {
    const trackingId = req.body.trackingId;
    const productId = req.body.productId;

    if (!trackingId || !productId) {
        return res.status(400).json({
            success: false,
            message: "unable to delete tracking"
        })
    }

    try {
        const tracking = await Tracking.findById(trackingId);
        const product = await Product.findById(productId);
        if (!tracking || !product) {
            return res.status(404).json({
                success: false,
                message: "unable to delete tracking"
            })
        }
        await Tracking.deleteOne({ _id: trackingId })
        await Product.deleteOne({ _id: productId })
        return res.status(200).json({
            success: true,
            message: "Tracking delete"
        })
    } catch (error) {
        console.error("Error while deleting tracking:", error)
        return res.status(500).json({
            success: false,
            message: "Error while pausing deleting tracking"
        })
    }
})

export default router