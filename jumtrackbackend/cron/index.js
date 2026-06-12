import cron from 'node-cron';
// import priceTrackerCron from './priceTracker.cron.js';
import { trackPriceChanges } from '../services/tracking.service.js';

function cronJob() {
    console.log("cron job initialized")
    cron.schedule('* * * * *', async () => {
        console.log("this minute checked")
        // await priceTrackerCron()
        await trackPriceChanges()
    })
}

export default cronJob;