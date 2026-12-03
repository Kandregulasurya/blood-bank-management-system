import express from "express";
import { protectAdmin } from "../middlewares/authMiddleware.js";
import {
  getAllFacilities,
  approveFacility,
  rejectFacility,
  getDashboardStats,
  getAllDonors,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/facilities", protectAdmin, getAllFacilities);
router.put("/facility/approve/:id", protectAdmin, approveFacility);
router.put("/facility/reject/:id", protectAdmin, rejectFacility);
router.get("/dashboard", protectAdmin, getDashboardStats);
router.get("/donors", protectAdmin, getAllDonors);


export default router;
