const express = require("express");
const {
  bookAppointment,
  cancelAppointment,
  getAppointments
} = require("../controllers/appointmentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, bookAppointment);
router.delete("/:id", protect, cancelAppointment);
router.get("/", protect, getAppointments);

module.exports = router;
