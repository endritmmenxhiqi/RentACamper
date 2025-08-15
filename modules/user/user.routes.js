import express from "express";
import {
  createUser,
  getAllUsers,
  getOneUser,
  updateUser,
  updateUserRole,
  deleteUser,
  changePassword,
  deleteMe,
  getMyProfile,
} from "./user.controller.js";
import { authorize, isAuthenticated } from "../../middleware/auth.middleware.js";

const router = express.Router();

// Public
router.post("/", createUser);

// Authenticated actions
router.use(isAuthenticated); // nga ky moment të gjitha endpoint-et kërkojnë login

// Change password
router.put("/change-password", authorize(["admin","moderator","user","owner"]), changePassword);

// My profile
router.get("/me", authorize(["admin","moderator","user","owner"]), getMyProfile);
router.delete("/deleteMe", authorize(["admin","moderator","user","owner"]), deleteMe);

// Admin / moderator actions
router.get("/", authorize(["admin","moderator"]), getAllUsers);
router.get("/:id", authorize(["admin","moderator"]), getOneUser);
router.put("/:id", authorize(["admin","moderator"]), updateUser);
router.put("/:id/role", authorize(["moderator"]), updateUserRole);
router.delete("/:id", authorize(["admin","moderator"]), deleteUser);

export default router;
