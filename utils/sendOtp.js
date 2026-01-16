const axios = require("axios");
const dotenv = require("dotenv")
dotenv.config()

const sendOtp = async (mobile, otp) => {
try {
    const response = await axios.get(
      `https://2factor.in/API/V1/${process.env.TWO_FACTOR_API_KEY}/SMS/${mobile}/AUTOGEN`
    );

      return response.data.Details
   

  } catch (error) {
    res.status(500).json({ error: "OTP send failed" });
  }
};

module.exports = sendOtp;
