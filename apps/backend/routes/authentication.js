import express from "express";
const router = express.Router();
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import sendOtpMail from "../sendOtp.js";
dotenv.config();

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString()
}
router.post("/register", async (req, res) => {
    const {
        fullname,
        email,
        password,
    } = req.body;

    try {
        const userExists = await User.findOne({ email });

        // check if user already exists
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            })
        }

        const otp = generateOTP();
        const hashedOTP = await bcrypt.hash(otp, 12);
        // hash password
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);

        // send otp to email
        await sendOtpMail(email, otp, fullname);

        // crreate new user
        const newUser = await User.create({
            fullname,
            email,
            password: hashedPassword,
            otp: hashedOTP,
            otpExpires: Date.now() + 10 * 60 * 1000
        });

        return res.status(201).json({
            success: true,
            message: "Account created successfully",
        })
    } catch (error) {
        console.error("Error during registration:", error);
        res.status(500).json({
            success: false,
            message: "Error during registration"
        });
    }
})

router.post("/login", async (req, res) => {
    // console.log(req.body)
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        //CREATE JWT PAYLOAD
        const payload = {
            id: user._id,
            fullname: user.fullname,
            email: user.email
        }

        //sign jwt
        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        return res.status(200).json({
            success: true,
            message: "Login successfully",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "something went wrong"
        })
    }
})

router.post("/verify-otp", async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        const isMatch = await bcrypt.compare(otp, user.otp);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid otp"
            })
        }

        if (Date.now() > user.otpExpires) {
            return res.status(400).json({ message: "OTP expired" })
        }

        user.isVerified = true
        user.otp = null
        user.otpExpires = null

        await user.save()

        res.status(200).json({ message: "Email verified successfully" })
    } catch (error) {
        console.error("Error during OTP verification:", error);
        return res.status(500).json({
            success: false,
            message: "Error during OTP verification"
        })
    }
})

export default router;

