import express from "express";
const router = express.Router();
import Product from "../models/product.js";
import Tracking from "../models/tracking.js";
import axios from "axios";
import * as cheerio from "cheerio";
import mongoose from "mongoose";
import verifyJWT from "../middlewares/verifyJWT.js";

router.put("/", verifyJWT, async (req, res) => {
    const { productURL, userId } = req.body;
    try {
        // Validate userId is a valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Error while adding product"
            });
        }
        const { data } = await axios.get(productURL);
        const jumiaProductStructure = cheerio.load(data);

        // extract product name
        const jumiaProductTitle = jumiaProductStructure('h1.-fs20.-pts.-pbxs').text().trim() || 'Title not found';

        //extract product imageurl
        const jumiaProductImage =
            jumiaProductStructure("img.-fw.-fh").first().attr("data-src") ||
            jumiaProductStructure("img.-fw.-fh").first().attr("src") || null;

        // extract currency
        const p = jumiaProductStructure(".-fs24.-prxs").first().text().trim() || null;
        const jumiaProductCurrency = p.split("")[0] || null;
        // extract product price
        const jumiaProductPrice = Number(p.split(" ")[1].split(",").join(""));
        // const jumiaProductPrice = jumiaProductStructure(".-fs24.-prxs").first().text().trim() || null;

        // old price
        const pOld = jumiaProductStructure(".-tal.-gy5").first().text().trim() || null;
        const jumiaProductOldPrice = Number(pOld.split(" ")[1].split(",").join(""));

        // extract product discount percentage
        const jumiaProductDiscount = jumiaProductStructure(".bdg._dsct._sm").text().trim() || null;


        // Extract availability
        let jumiaProductAvailability = "out-of-stock";
        jumiaProductStructure("button").each((_, btn) => {
            const text = jumiaProductStructure(btn).text().toLowerCase().trim();

            if (text === "add to cart") {
                jumiaProductAvailability = "in-stock";
            }
        });

        // check if the user is tracking that product already
        const existingTracking = await Tracking.findOne({ userId, productURL });

        if (existingTracking) {
            return res.status(400).json({
                success: false,
                message: "You are already tracking this product"
            })
        }

        if (jumiaProductAvailability == "out-of-stock") {
            return res.status(400).json({
                success: false,
                message: "Product is out of stock"
            })
        }
        // create new product
        const newProduct = await Product.create({
            productName: jumiaProductTitle,
            productURL,
            productImageURL: jumiaProductImage,
            currency: jumiaProductCurrency,
            currentPrice: jumiaProductPrice,
            oldPrice: jumiaProductOldPrice,
            discountPercentage: jumiaProductDiscount,
            availability: jumiaProductAvailability,
        });

        // create tracking entry for the new product
        const newTracking = await Tracking.create({
            userId,
            productId: newProduct._id,
            productURL,
            status: "active",
            nextCheckedAt: new Date(Date.now() + 10 * 60000) // schedule first check after 10 minutes
        });

        return res.status(201).json({
            success: true,
            message: "Product added successfully",
            productId: newProduct._id
        })
    } catch (error) {
        console.error("Error while adding product:", error);
        res.status(500).json({
            success: false,
            message: "Error while adding product"
        })
    }
})
export default router;