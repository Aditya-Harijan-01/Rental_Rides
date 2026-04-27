import * as bookingService from "./booking.service.js";

// Create booking
export const createBooking = async (req, res) => {
  try {
    const booking = await bookingService.createBooking(
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get my bookings
export const getMyBookings = async (req, res) => {
  const bookings = await bookingService.getUserBookings(req.user._id);

  res.json({
    success: true,
    bookings,
  });
};