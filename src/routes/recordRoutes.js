const express = require("express");
const router = express.Router();

const {
  getAllRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
  getCategories,
} = require("../controllers/recordControllers");
const { authenticate, authorize } = require("../middleware/auth");

router.get(
  "/categories",
  authenticate,
  authorize("admin", "analyst", "viewer"),
  getCategories
);

router.get(
  "/",
  authenticate,
  authorize("admin", "analyst", "viewer"),
  getAllRecords
);

router.get(
  "/:id",
  authenticate,
  authorize("admin", "analyst", "viewer"),
  getRecordById
);

router.post(
  "/",
  authenticate,
  authorize("admin", "analyst"),
  createRecord
);

router.patch(
  "/:id",
  authenticate,
  authorize("admin"),
  updateRecord
);

router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  deleteRecord
);

module.exports = router;
