import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phoneNumber: { type: String, default: null },
    isActive: { type: Boolean, default: true },
    role: {
      type: String,
      enum: ["admin", "user", "moderator", "owner"],
      default: "user",
    },
    profileImage: { type: String, default: null },
    address: { type: String, default: null },
    bio: { type: String, default: null },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
