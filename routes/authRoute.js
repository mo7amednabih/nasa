const express = require("express");
const {
  signup,
  verifyEmailUser,
  protect,
  protectCode,
  login,
  forgetPassword,
  verifyPassResetCode,
  resetPassword,
} = require("../services/authService");
// const { uploadUserImage, resizeImage } = require("../services/studentService");
const {
  signupUserValidator,
  loginValidator,
  resetValidator,
} = require("../utils/validators/authValidator");

const Verification = require("../models/codeModel");

const deleteExpiredVerifications = async () => {
  const now = new Date();

  try {
    // Find all expired records
    const expiredVerifications = await Verification.find({
      expiresAt: { $lt: now },
    });

    // Delete all expired records
    await Verification.deleteMany({
      _id: { $in: expiredVerifications.map((v) => v._id) },
    });

    console.log(
      `${expiredVerifications.length} expired verifications deleted.`
    );
  } catch (err) {
    console.error("Error deleting expired verifications:", err);
  }
};

// Call the function
deleteExpiredVerifications();

const cloudinary = require("../utils/cloudinary");
const upload = require("../middleware/multer");

const router = express.Router();

router.post(
  "/signup",
  // uploadUserImage,
  // resizeImage,
  signupUserValidator,
  signup
);
router.post("/verifyEmailUser", protectCode, verifyEmailUser);

router.post("/login", loginValidator, login);
router.post("/forgetpass", forgetPassword);
router.post("/verifycode", protect, verifyPassResetCode);
router.put("/resetpassword", protect, resetValidator, resetPassword);

module.exports = router;
