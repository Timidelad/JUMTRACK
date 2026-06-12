import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },

    productURL: {
        type: String,
        required: true,
    },

    productImageURL: {
        type: String,
        required: true,
    },

    currency: {
        type: String,
    },

    currentPrice: {
        type: Number,
    },

    oldPrice: {
        type: Number,
    },

    discountPercentage: {
        type: String,
        default: 0
    },

    availability: {
        type: String,
        enum: ["in-stock", "out-of-stock"]
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Product = mongoose.model("Product", productSchema);
export default Product;