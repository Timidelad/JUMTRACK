import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
    },

    trackingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tracking",
    },

    oldPrice: {
        type: Number,
    },

    type: {
        type: String,
    },

    newPrice: {
        type: Number,
    },

    status: {
        type: String,
        enum: ["PENDING", "SENT", "FAILED"],
        default: "PENDING"
    },

    errorMessage: {
        type: String,
    },

    createdAt: {
        type: Date,
        default: Date.now
    },
});

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;