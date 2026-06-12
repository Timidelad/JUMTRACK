import express from 'express';
const router = express.Router();
import verifyAdmin from '../middlewares/verifyAdmin.js';
import isAdmin from '../middlewares/isAdmin.js';

router.get('/', verifyAdmin, isAdmin, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "You are an admin!!!!!!"
    })
})

export default router;