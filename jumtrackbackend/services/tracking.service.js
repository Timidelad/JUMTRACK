import Tracking from "../models/tracking.js";
import { scraper } from "./scraper.service.js";
import { createNotification } from "./notification.service.js";

export async function trackPriceChanges() {
    const now = new Date();

    const trackings = await Tracking.find({
        nextCheckedAt: { $lte: now },
        isBeingChecked: false,
        active: true
    }).populate("productId").populate("userId");

    for (const tracking of trackings) {
        try {
            tracking.isBeingChecked = true;
            await tracking.save();

            if (!tracking.productId) {
                throw new Error("Tracking product record is missing");
            }

            const previousPrice = tracking.productId.currentPrice;
            const { discountedPrice } = await scraper(tracking.productURL);

            if (discountedPrice !== previousPrice) {
                await createNotification({
                    discountedPrice, tracking
                });

                tracking.productId.oldPrice = previousPrice;
                tracking.productId.currentPrice = discountedPrice;
                await tracking.productId.save();
            }

            tracking.lastCheckedAt = new Date();
            tracking.nextCheckedAt = new Date(Date.now() + tracking.interval * 60000);
            tracking.isBeingChecked = false;
            tracking.failureCount = 0;
            tracking.lastError = null;
            await tracking.save();
        } catch (error) {
            const failureCount = tracking.failureCount + 1;
            const maxBackoffMs = 6 * 60 * 60 * 1000;
            const retryDelayMs = Math.min(tracking.retryInterval * (2 ** (failureCount - 1)), maxBackoffMs);

            tracking.failureCount = failureCount;
            tracking.lastError = error?.message || String(error);
            tracking.lastCheckedAt = new Date();
            tracking.nextCheckedAt = new Date(Date.now() + retryDelayMs);
            tracking.isBeingChecked = false;
            await tracking.save();
        }
    }
}