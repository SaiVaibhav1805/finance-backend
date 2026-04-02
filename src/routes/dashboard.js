const express = require("express");
const router = express.Router();

const {
  getSummary,
  getByCategory,
  getMonthlyTrends,
  getRecentActivity,
} = require("../controllers/dashboardController");
const { authenticate, authorize } = require("../middleware/auth");

const allRoles = authorize("admin", "analyst", "viewer");

router.get("/summary", authenticate, allRoles, getSummary);
router.get("/by-category", authenticate, allRoles, getByCategory);
router.get("/trends", authenticate, allRoles, getMonthlyTrends);
router.get("/recent", authenticate, allRoles, getRecentActivity);

module.exports = router;