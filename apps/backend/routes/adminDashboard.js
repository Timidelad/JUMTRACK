import express from "express";
const router = express.Router();
import Tracking from "../models/tracking.js";
import User from "../models/user.js";
import Product from "../models/product.js";
import Notification from "../models/notification.js";
import verifyAdmin from "../middlewares/verifyAdmin.js";
import isAdmin from "../middlewares/isAdmin.js";
router.get("/", verifyAdmin, isAdmin, async (req, res) => {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const [
        totalUsers,
        totalProducts,
        totalTrackings,
        activeTrackings,
        notificationsLast24h,
        successfulScrapes,
        totalScrapes,
        unsuccessfulScrapes
    ] = await Promise.all([
        User.countDocuments(),
        Product.countDocuments(),
        Tracking.countDocuments(),
        Tracking.countDocuments({ active: true }),
        Notification.countDocuments({ createdAt: { $gte: last24h } }),
        Tracking.countDocuments({
            lastCheckedAt: { $gte: last24h },
            lastError: null
        }),
        Tracking.countDocuments({ lastCheckedAt: { $gte: last24h } }),
        Tracking.countDocuments({
            lastCheckedAt: { $gte: last24h },
            lastError: { $ne: null }
        })
    ])

    const scrapeSuccessRate = totalScrapes === 0 ? 100 : (successfulScrapes / totalScrapes) * 100;

    return res.status(200).json({
        success: true,
        data: {
            totalUsers,
            totalProducts,
            totalTrackings,
            activeTrackings,
            notificationsLast24h,
            scrapesSuccessRate: Number(scrapeSuccessRate.toFixed(2)),
            unsuccessfulScrapes
        }
    })
})
export default router;