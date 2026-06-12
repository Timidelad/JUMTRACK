import Admin from '../models/admin.js';
const isAdmin = async (req, res, next) => {
    const email = req.query.email;
    // console.log(email)
    try {
        const admin = await Admin.findOne({ email });
        if (admin.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "You are not an admin!!!!!!"
            })
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error occured"
        })
    }
};

export default isAdmin;