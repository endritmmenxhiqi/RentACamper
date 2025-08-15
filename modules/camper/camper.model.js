import mongoose from "mongoose";

const camperSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  description: { type: String, default: "" },
  pricePerDay: { type: Number, required: true },
  maxGuests: { type: Number, required: true },
  image: { type: String, default: "" },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

const Camper = mongoose.model("Camper", camperSchema);
export default Camper;
