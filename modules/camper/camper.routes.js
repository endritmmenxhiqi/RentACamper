import express from "express";
import {
  createCamper,
  getAllCampers,
  getOneCamper,
  updateCamper,
  deleteCamper,
} from "./camper.controller.js";
import { isAuthenticated, authorize } from "../../middleware/auth.middleware.js";
import upload from "../../config/multer.js";

const router = express.Router();

router.post("/", isAuthenticated, authorize(["admin", "moderator"]), upload.single("image"), createCamper);
router.put("/:id", isAuthenticated, authorize(["admin", "moderator"]), upload.single("image"), updateCamper);
router.delete("/:id", isAuthenticated, authorize(["admin", "moderator"]), deleteCamper);
router.get("/", getAllCampers);
router.get("/:id", getOneCamper);

export default router;
