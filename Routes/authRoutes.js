const express = require("express");
const { sendOtp, verifyOtp, sendMessage } = require("../controllers/authControllers");

const router = express.Router();

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/send-message", sendMessage);

module.exports = router;
