const express = require("express");
const { registerUser, loginUser, getUsers, getDoctors } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", protect, getUsers);
router.get("/doctors", protect, getDoctors); 

module.exports = router;
