import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const verifyAdmin = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Senior man, you dont have access to this resources oo!!!"
            })
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.ADMIN_JWT_SECRET);

        next();
    } catch (error) {
        console.error("JWT verification Error:", error);
        return res.status(400).json({
            success: false,
            message: "An error occured"
        })
    }
};

export default verifyAdmin;