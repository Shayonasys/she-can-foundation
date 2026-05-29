const express = require("express");
const {
  createSubmission,
  getSubmissions,
  updateStatus,
  deleteSubmission,
} = require("../controllers/submissionController");
const { protect, adminOnly } = require("../middleware/auth");
const { body, param } = require("express-validator");

const router = express.Router();

router.post(
  "/",
  [
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required")
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be 2–100 characters"),
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Enter a valid email"),
    body("message")
      .trim()
      .notEmpty()
      .withMessage("Message is required")
      .isLength({ min: 10, max: 2000 })
      .withMessage("Message must be 10–2000 characters"),
  ],
  createSubmission,
);
router.get("/", protect, adminOnly, getSubmissions);
router.patch(
  "/:id/status",
  protect,
  adminOnly,
  [
    param("id").isMongoId().withMessage("Invalid submission id"),
    body("status")
      .isIn(["new", "read", "archived"])
      .withMessage("Status must be new, read, or archived"),
  ],
  updateStatus,
);
router.delete(
  "/:id",
  protect,
  adminOnly,
  [param("id").isMongoId().withMessage("Invalid submission id")],
  deleteSubmission,
);

module.exports = router;
