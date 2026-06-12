import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    whatsappNumber: {
        type: String,
        default: null
    },

    emailNotifications: {
        type: Boolean,
        default: true
    },

    whatsappNotifications: {
        type: Boolean,
        default: false
    },

    defaultInterval: {
        type: String,
        default: "0 * * * *"
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    otp: {
        type: String
    },

    otpExpires: {
        type: Date
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model("User", userSchema);
export default User;