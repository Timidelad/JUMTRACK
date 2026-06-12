import { trackPriceChanges } from "../services/tracking.service.js";

function priceTrackerCron() {
    trackPriceChanges()
}

export default priceTrackerCron;