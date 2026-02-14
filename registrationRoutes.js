import express from "express";
import { registerEvent } from "../controllers/registrationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, registerEvent);

export default router;
