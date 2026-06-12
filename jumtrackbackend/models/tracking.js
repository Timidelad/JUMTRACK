import mongoose from "mongoose";

const trackingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    productURL: {
        type: String,
        required: true,
    },

    active: {
        type: Boolean,
        default: true
    },

    interval: {
        type: Number,
        default: 10,
    },

    isBeingChecked: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    nextCheckedAt: {
        type: Date,
    },

    notificationChannel: {
        type: String,
        enum: ["EMAIL", "WHATSAPP", "IN_APP"],
        default: "EMAIL"
    },

    lastCheckedAt: {
        type: Date,
        default: Date.now,
    },

    failureCount: {
        type: Number,
        default: 0
    },

    retryInterval: {
        type: Number,
        default: 10 * 60 * 1000
    },

    lastError: {
        type: String,
        default: null
    }
});

const Tracking = mongoose.model("Tracking", trackingSchema);
export default Tracking;