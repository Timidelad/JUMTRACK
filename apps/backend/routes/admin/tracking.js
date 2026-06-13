import express from "express";
const router = express.Router();
import Tracking from "../../models/tracking.js";
import verifyAdmin from "../../middlewares/verifyAdmin.js";
import isAdmin from "../../middlewares/isAdmin.js";

router.get('/tracking', verifyAdmin, isAdmin, async (req, res) => {
    const page = parseInt(req.query.page);
    const limit = parseInt(req.query.limit);
    const skip = (page - 1) * limit;
    const active = req.query.active;
    const minFailure = parseInt(req.query.minFailure);
    let filter = {};
    if (active === true) {
        filter.active = true;
    }
    if (active === false) {
        filter.active = false;
    }
    if (minFailure) {
        filter.minFailure = { $gte: { minFailure } }
    }

    try {
        const [trackings, total] = await Promise.all([
            Tracking.find(filter)
                .populate('productId', 'productName')
                .populate('userId', 'fullname email')
                .skip(skip)
                .limit(limit)
                .sort({ lastCheckedAt: -1 })
                .lean(),
            Tracking.countDocuments(filter)
        ]);
        return res.status(200).json({
            success: true,
            trackings,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            }
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "server error"
        })
    }
})
export default router;