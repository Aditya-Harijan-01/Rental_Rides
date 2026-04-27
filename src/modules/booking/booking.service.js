import Booking from "./booking.model.js";
import Vehicle from "../vehicle/vehicle.model.js";
import { calculatePrice } from "../../utils/priceCalculator.js";

// Check overlap
const isVehicleAvailable = async (vehicleId, startTime, endTime) => {
  const existingBooking = await Booking.findOne({
    vehicleId,
    status: { $ne: "cancelled" },
    $or: [
      {
        startTime: { $lt: new Date(endTime) },
        endTime: { $gt: new Date(startTime) },
      },
    ],
  });

  return !existingBooking;
};

// Create Booking
export const createBooking = async (data, userId) => {
  const { vehicleId, startTime, endTime } = data;

  // Check vehicle
  const vehicle = await Vehicle.findById(vehicleId);
  if (!vehicle) throw new Error("Vehicle not found");

  // Check availability
  const isAvailable = await isVehicleAvailable(
    vehicleId,
    startTime,
    endTime
  );

  if (!isAvailable) {
    throw new Error("Vehicle already booked for selected time");
  }

  // Calculate price
  const totalPrice = calculatePrice(
    startTime,
    endTime,
    vehicle.pricePerHour
  );

  // Create booking
  const booking = await Booking.create({
    userId,
    vehicleId,
    startTime,
    endTime,
    totalPrice,
  });

  return booking;
};

// Get user bookings
export const getUserBookings = async (userId) => {
  return await Booking.find({ userId }).populate("vehicleId");
};