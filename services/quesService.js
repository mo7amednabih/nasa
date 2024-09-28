const asyncHandler = require("express-async-handler");

const ApiError = require("../utils/apiError");

const Ques = require("../models/quesModel");

exports.createQuestion = asyncHandler(async (req, res) => {
  const ques = await Ques.create(req.body);
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

exports.getQuestionsEnergy = asyncHandler(async (req, res) => {
  const ques = await Ques.find({ category: "renewable-energy" }).select(
    "-result -explain"
  );
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

exports.getQuestionswildFires = asyncHandler(async (req, res) => {
  const ques = await Ques.find({ category: "wild-fires" }).select(
    "-result -explain"
  );
  res.status(201).json({
    status: "success",
    data: ques,
  });
});
exports.getQuestionsAirQuality = asyncHandler(async (req, res) => {
  const ques = await Ques.find({ category: "air-quality" }).select(
    "-result -explain"
  );
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

exports.getQuestionsGreengases = asyncHandler(async (req, res) => {
  const ques = await Ques.find({ category: "greenhouse-gases" }).select(
    "-result -explain"
  );
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

exports.getQuestionsSoil = asyncHandler(async (req, res) => {
  const ques = await Ques.find({ category: "soil" }).select("-result -explain");
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

exports.getQuestionsWater = asyncHandler(async (req, res) => {
  const ques = await Ques.find({ category: "water" }).select(
    "-result -explain"
  );
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

// exports.getQuestionsBiodiversity = asyncHandler(async (req, res) => {
//   const ques = await Ques.find({ category: " Biodiversity" }).select(
//     "-result -explain"
//   );
//   res.status(201).json({
//     status: "success",
//     data: ques,
//   });
// });

// exports.getQuestionsSocialandEconomic = asyncHandler(async (req, res) => {
//   const ques = await Ques.find({ category: "Social and Economic" }).select(
//     "-result -explain"
//   );
//   res.status(201).json({
//     status: "success",
//     data: ques,
//   });
// });

exports.getQuestionsSealevels = asyncHandler(async (req, res) => {
  const ques = await Ques.find({ category: "sea-levels" }).select(
    "-result -explain"
  );
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

exports.getQuestion = asyncHandler(async (req, res) => {
  const id = req.params;
  const ques = await Ques.findById(id).select("-result -explain");
  if (!ques) {
    return next(new ApiError(`No question for this id ${id}`, 404));
  }
  res.status(201).json({
    status: "success",
    data: ques,
  });
});

exports.updateQuestion = asyncHandler(async (req, res, next) => {
  const document = await Ques.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!document) {
    return next(new ApiError(`No document for this id ${id}`, 404));
  }
  // Trigger "update" event when update document
  document.save();
  res.status(200).json({ data: document });
});

exports.deleteQuestion = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const document = await Ques.findByIdAndDelete(id);
  if (!document) {
    return next(new ApiError(`No document for this id ${id}`, 404));
  }

  res.status(204).json({
    message: "Question deleted successfully",
  });
});
