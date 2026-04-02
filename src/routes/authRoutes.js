const express = require("express");
const router = express.Router();

const { register, login, getMe } = require("../controllers/authController");
const { authenticate, authorize } = require("../middleware/auth");

router.post("/login", login);

router.post("/register", authenticate, authorize("admin"), register);

router.get("/me", authenticate, getMe);

module.exports = router;