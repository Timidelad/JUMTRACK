import express from "express";
import authenticationRoutes from "./routes/authentication.js";
import productRoute from "./routes/addProduct.js";
import verifyJWT from "./routes/protect.js"
import getProducts from "./routes/getProducts.js"
import trackingRoutes from "./routes/tracking.js"
import intervalRoutes from "./routes/interval.js"
import adminLoginRoutes from "./routes/adminLogin.js"
import adminDashboard from "./routes/adminDashboard.js"
import adminTracking from "./routes/admin/tracking.js"
import protectAdminRoute from "./routes/protect-Admin.js"
import connectDB from "./database.js";
import cors from "cors"
// import cronJob from "./testCron.js";
import cronJob from "./cron/index.js";
import dotenv from "dotenv";
dotenv.config();

// http://localhost:3000
const app = express();
app.use(cors({ origin: "https://jumtrack.vercel.app", methods: ["GET", "POST", "PUT", "DELETE"], credentials: true }));
// app.use(cors({ origin: "http://localhost:3000", methods: ["GET", "POST", "PUT", "DELETE"], credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT || 5000;
//connect to mongodb
connectDB();

// start cron job
cronJob()

app.use('/protect', verifyJWT)
app.use('/authentication', authenticationRoutes)
app.use('/addproduct', productRoute)
app.use('/getproducts', getProducts)
app.use('/tracking', trackingRoutes)
app.use('/interval', intervalRoutes)
app.use('/admin', adminLoginRoutes)
app.use('/admin-dashboard', adminDashboard)
app.use('/admin-tracking', adminTracking)
app.use('/protect-admin', protectAdminRoute)
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})