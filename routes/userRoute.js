const express = require("express");

const {
  answerQuestion,
  getUserCategoriesQuestions,
} = require("../services/userService");

const authService = require("../services/authService");
const router = express.Router();

router
  .route("/")
  .post(authService.protect, authService.allowedTo("user"), answerQuestion)
  .get(
    authService.protect,
    authService.allowedTo("user"),
    getUserCategoriesQuestions
  );

module.exports = router;
