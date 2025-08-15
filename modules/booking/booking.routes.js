import express from "express";
import {
  createBooking,
   getAllBookings,
  getUserBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
  getMonthlyBookings,
  getBookingsInRange,
  getTopBookedCampers,
  getBookingCountForCamper
} from "./booking.controller.js";
import { isAuthenticated, authorize } from "../../middleware/auth.middleware.js";

const router = express.Router();

// Booking CRUD
router.post("/", isAuthenticated, createBooking);
router.get("/", isAuthenticated, authorize(["admin", "moderator"]), getAllBookings);
router.get("/me", isAuthenticated, getUserBookings);
router.get("/:id", isAuthenticated, getBookingById);
router.patch("/:id/status", isAuthenticated, authorize(["admin", "moderator", "user"]), updateBookingStatus);
router.delete("/:id", isAuthenticated, authorize(["admin", "moderator"]), deleteBooking);

// Booking Statistics
router.get("/stats/monthly", isAuthenticated, authorize(["admin", "moderator"]), getMonthlyBookings);
router.get("/stats/range", isAuthenticated, authorize(["admin", "moderator"]), getBookingsInRange);
router.get("/stats/top-campers", isAuthenticated, authorize(["admin", "moderator"]), getTopBookedCampers);
router.get("/stats/camper/:camperId", isAuthenticated, authorize(["admin", "moderator"]), getBookingCountForCamper);

export default router;
