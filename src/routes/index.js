import express from "express";
import authRoutes from "../modules/auth/auth.route.js";
import vehicleRoutes from "../modules/vehicle/vehicle.route.js";
import bookingRoutes from "../modules/booking/booking.route.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/vehicles", vehicleRoutes);
router.use("/bookings", bookingRoutes);

export default router;