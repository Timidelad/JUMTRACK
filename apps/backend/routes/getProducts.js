import express from "express";
const router = express.Router();
import Tracking from "../models/tracking.js";

router.get("/", async (req, res) => {
    // Accept userId via query string to match frontend axios.get usage
    const userId = req.query.userId || req.body?.userId;

    if (!userId) {
        return res.status(400).json({
            success: false,
            message: "userId is required",
        });
    }
    try {
        const products = await Tracking.find({ userId }).populate('productId');
        return res.status(200).json({
            success: true,
            products
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error while fetching products"
        });
    }
})

router.get("/test", async (req, res) => {
    const userId = req.query.userId || req.body?.userId;

    if (!userId) {
        return res.status(400).json({
            success: false,
            message: "userId is required",
        });
    }

    try {
        const details = await Tracking.find({ userId }).populate('productId').populate('userId');
        console.log(details);
        res.status(200).json({
            success: true,
            details
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error while fetching products"
        });
    }
})

export default router;