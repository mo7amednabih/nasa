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

router.route("/Energy").get(getQuestionsEnergy);
router.route("/WildFires").get(getQuestionswildFires);
router.route("/AirQuality").get(getQuestionsAirQuality);
router.route("/Sealevels").get(getQuestionsSealevels);
router.route("/SocialandEconomic").get(getQuestionsSocialandEconomic);
router.route("/Biodiversity").get(getQuestionsBiodiversity);
router.route("/Water").get(getQuestionsWater);
router.route("/Soil").get(getQuestionsSoil);
router.route("/Greengases").get(getQuestionsGreengases);

router
  .route("/:id")
  .get(getQuestion)
  .put(authService.protect, authService.allowedTo("admin"), updateQuestion)
  .delete(authService.protect, authService.allowedTo("admin"), deleteQuestion);
module.exports = router;
