import express from 'express';
import verifyJWT from '../middlewares/verifyJWT.js';
const router = express.Router();

router.get('/', verifyJWT, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Login successfully"
    })
})

export default router;