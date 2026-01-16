const User = require("../models/userModels");
const generateOtp = require("../utils/generateOtp");
const transporter = require("../config/mail");
// const jwt = require("jsonwebtoken");

const sendOtp = async (req, res) => {
  const { email } = req.body;

  const otp = generateOtp();
  const expiry = new Date(Date.now() + 5 * 60 * 1000); // 5 min
  try {
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({ email, otp, otpExpiry: expiry });
    } else {
      user.otp = otp;
      user.otpExpiry = expiry;
      await user.save();
    }

    await transporter.sendMail({
      to: email,
      subject: "Your Login OTP",
      html: `<h3>Your OTP is ${otp}</h3>`,
    });

    res.status(201).json({
      success: true,
      message: "OTP sent to email",
      email:email

    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.otp !== otp || user.otpExpiry < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    // const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    //   expiresIn: "1d",
    // });

    res.status(200).json({
      success: true,
      message: "Login successful",
      // token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { email, message } = req.body;
    await transporter.sendMail({
      to: email,
      subject: "Welcome to OpenBlog",
      html: message,
    });
    res.status(200).json({
      success: true,
      message: "message send on email successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { sendOtp, verifyOtp,sendMessage };
