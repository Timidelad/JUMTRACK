import express from 'express';
const router = express.Router();
import Admin from '../models/admin.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(400).json({
                success: false,
                message: "you no be admin na"
            })
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "You no be admin na!!!"
            })
        }

        const payload = {
            id: admin._id,
            username: admin.username,
            email: admin.email
        }

        const token = jwt.sign(
            payload,
            process.env.ADMIN_JWT_SECRET,
            { expiresIn: process.env.ADMIN_JWT_EXPIRES_IN }
        );

        return res.status(200).json({
            success: true,
            message: "Admin login successful",
            token,
            admin: {
                id: admin._id,
                username: admin.username,
                email: admin.email
            }
        })
    } catch (error) {
        console.error("Error during admin login:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
})

export default router;