import express from "express";
import * as bookingController from "./booking.controller.js";
import authMiddleware from "../../middleware/auth.middleware.js";
import bookingRoutes from "../modules/booking/booking.route.js";

const router = express.Router();

// Create booking
router.post("/", authMiddleware, bookingController.createBooking);

// Get user bookings
router.get("/my", authMiddleware, bookingController.getMyBookings);

router.use("/bookings", bookingRoutes);

export default router;