const express = require("express");

const {
  createQuestion,
  getQuestionsEnergy,
  getQuestion,
  updateQuestion,
  deleteQuestion,
} = require("../services/quesService");

const authService = require("../services/authService");
const router = express.Router();

router
  .route("/")
  .post(authService.protect, authService.allowedTo("admin"), createQuestion)
  .get(getQuestionsEnergy);
router
  .route("/:id")
  .get(getQuestion)
  .put(authService.protect, authService.allowedTo("admin"), updateQuestion)
  .delete(authService.protect, authService.allowedTo("admin"), deleteQuestion);
module.exports = router;
