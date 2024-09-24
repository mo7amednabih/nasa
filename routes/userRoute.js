const express = require("express");

const { answerQuestion } = require("../services/userService");

const authService = require("../services/authService");
const router = express.Router();

router
  .route("/")
  .post(authService.protect, authService.allowedTo("user"), answerQuestion);

module.exports = router;
