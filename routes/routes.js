import express from "express";

const router = express.Router();

import userRoutes from "../modules/user/user.routes.js";
import authRoutes from "../modules/auth/auth.routes.js";
import bookingRoutes from "../modules/booking/booking.routes.js";
import camperRoutes from "../modules/camper/camper.routes.js"; // shto camper routes, nëse ekziston


router.use("/users", userRoutes);
router.use("/auth", authRoutes);
router.use("/bookings", bookingRoutes);
router.use("/campers", camperRoutes);  



export default router;
