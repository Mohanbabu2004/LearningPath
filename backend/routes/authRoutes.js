const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);
router.post("/verify-email", authController.verifyEmail);
router.post("/forgot-password/send-pin", authController.sendResetPin);
router.post("/forgot-password/reset", authController.resetPassword);

module.exports = router;
