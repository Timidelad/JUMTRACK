import jwt from "jsonwebtoken";
const verifyJWT = (req, res, next) => {
    try {
        // Get authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Error!!!"
            });
        }

        // 2. Extract token
        const token = authHeader.split(" ")[1];

        // 3. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Move to next middleware / route
        next();
    } catch (error) {
        console.error("JWT Verification Error:", error);
        return res.status(400).json({
            success: false,
            message: "Error!!!"
        });
    }
};

export default verifyJWT;