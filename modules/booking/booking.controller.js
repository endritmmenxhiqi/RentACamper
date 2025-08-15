import Booking from "./booking.model.js";
import Camper from "../camper/camper.model.js";
import sendBookingStatusEmail from "../../config/sendBookingStatusEmail.js";
import mongoose from "mongoose";

export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "confirmed", "paid", "cancelled"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const booking = await Booking.findById(req.params.id).populate("user", "firstName lastName email");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Kontrollo nëse user-i ekziston në booking
    if (!booking.user) {
      return res.status(404).json({ message: "User associated with this booking not found" });
    }

    const isAdminOrMod = ["admin", "moderator"].includes(req.user.role);
    const isBookingOwner = booking.user._id.toString() === req.user._id.toString();

    if (!isBookingOwner && !isAdminOrMod) {
      return res.status(403).json({ message: "You are not authorized to modify this booking." });
    }

    if (!isAdminOrMod && isBookingOwner) {
      if (!(booking.status === "pending" && status === "cancelled")) {
        return res.status(403).json({ message: "You can only cancel bookings that are in pending status." });
      }
    }

    booking.status = status;
    await booking.save();

    try {
      await sendBookingStatusEmail(booking.user.email, booking.user.firstName, status);
    } catch (emailError) {
      console.error("Error sending booking status email:", emailError);
    }

    res.status(200).json({ message: "Booking status updated", booking });
  } catch (error) {
    console.error("Update booking error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const createBooking = async (req, res) => {
  try {
    // Accept both camper and camperId from frontend
    const camperId = req.body.camperId || req.body.camper;
    const { startDate, endDate, guests } = req.body;

    if (!camperId) {
      return res.status(400).json({ message: "Camper ID is required" });
    }

    const camper = await Camper.findById(camperId);
    if (!camper) {
      return res.status(404).json({ message: "Camper not found" });
    }

    const guestsNumber = Number(guests);
    if (isNaN(guestsNumber)) {
      return res.status(400).json({ message: "Numri i mysafirëve duhet të jetë numër i vlefshëm." });
    }

    if (guestsNumber > camper.maxGuests) {
      return res.status(400).json({ message: `Ky camper mund të marrë maksimumi ${camper.maxGuests} persona.` });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end <= start) {
      return res.status(400).json({ message: "End date must be after start date" });
    }

    const conflictingBooking = await Booking.findOne({
      camper: camperId,
      startDate: { $lte: end },
      endDate: { $gte: start },
      status: { $ne: "cancelled" }
    });

    if (conflictingBooking) {
      return res.status(409).json({
        message: `Kamperi është i zënë nga data ${conflictingBooking.startDate.toISOString().split('T')[0]} deri në ${conflictingBooking.endDate.toISOString().split('T')[0]}.`
      });
    }

    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = days * camper.pricePerDay;

    const booking = new Booking({
      user: req.user._id,
      camper: camperId,
      startDate: start,
      endDate: end,
      guests: guestsNumber,
      totalPrice,
      status: "pending"
    });

    await booking.save();

    try {
      await sendBookingStatusEmail(req.user.email, req.user.firstName, "pending");
    } catch (emailError) {
      console.error("Error sending booking status email on creation:", emailError);
    }

    res.status(201).json({ message: "Booking created successfully", booking });
  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("camper", "name image")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Get user bookings error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("camper", "name image")
      .populate("user", "firstName lastName email");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    console.error("Get booking by ID error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.error("Delete booking error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getMonthlyBookings = async (req, res) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();

    const bookings = await Booking.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${year}-01-01`),
            $lte: new Date(`${year}-12-31`),
          }
        }
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Get monthly bookings error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getBookingsInRange = async (req, res) => {
  try {
    const { start, end } = req.query;
    const startDate = new Date(start);
    const endDate = new Date(end);

    const bookings = await Booking.find({
      createdAt: {
        $gte: startDate,
        $lte: endDate
      }
    });

    res.status(200).json({ count: bookings.length, bookings });
  } catch (error) {
    console.error("Get bookings in range error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getTopBookedCampers = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;

    const topCampers = await Booking.aggregate([
      {
        $group: {
          _id: "$camper",
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      { $limit: limit },
      {
        $lookup: {
          from: "campers",
          localField: "_id",
          foreignField: "_id",
          as: "camper"
        }
      },
      {
        $unwind: "$camper"
      }
    ]);

    res.status(200).json(topCampers);
  } catch (error) {
    console.error("Get top booked campers error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getBookingCountForCamper = async (req, res) => {
  try {
    const camperId = req.params.camperId;
    const count = await Booking.countDocuments({ camper: new mongoose.Types.ObjectId(camperId) });
    res.status(200).json({ camperId, count });
  } catch (error) {
    console.error("Get booking count for camper error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "firstName lastName email")
      .populate("camper", "name price");
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Get all bookings error:", error);
    res.status(500).json({ message: "Error fetching bookings", error: error.message });
  }
};
