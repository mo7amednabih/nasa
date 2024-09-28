const express = require("express");

const {
  createQuestion,
  getQuestionsEnergy,
  getQuestionswildFires,
  getQuestionsAirQuality,
  getQuestionsSealevels,
  getQuestionsSocialandEconomic,
  getQuestionsBiodiversity,
  getQuestionsWater,
  getQuestionsSoil,
  getQuestionsGreengases,
  getQuestion,
  updateQuestion,
  deleteQuestion,
} = require("../services/quesService");

const authService = require("../services/authService");
const router = express.Router();

router
  .route("/")
  .post(authService.protect, authService.allowedTo("admin"), createQuestion);

router.route("/renewable-energy").get(getQuestionsEnergy);
router.route("/wild-fires").get(getQuestionswildFires);
router.route("/air-quality").get(getQuestionsAirQuality);
router.route("/sea-levels").get(getQuestionsSealevels);
// router.route("/SocialandEconomic").get(getQuestionsSocialandEconomic);
// router.route("/Biodiversity").get(getQuestionsBiodiversity);
router.route("/water").get(getQuestionsWater);
router.route("/soil").get(getQuestionsSoil);
router.route("/greenhouse-gases").get(getQuestionsGreengases);

router
  .route("/:id")
  .get(getQuestion)
  .put(authService.protect, authService.allowedTo("admin"), updateQuestion)
  .delete(authService.protect, authService.allowedTo("admin"), deleteQuestion);
module.exports = router;
