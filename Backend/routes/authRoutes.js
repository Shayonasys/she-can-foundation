const express = require("express");
const { login, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const { body } = require("express-validator");

const router = express.Router();

router.post(
  "/login",
  [
    body("email").trim().notEmpty().withMessage("Email is required").isEmail(),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  login,
);
router.get("/me", protect, getMe);

module.exports = router;
