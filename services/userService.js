const asyncHandler = require("express-async-handler");

const ApiError = require("../utils/apiError");

const Ques = require("../models/quesModel");
const User = require("../models/userModel");

exports.answerQuestion = asyncHandler(async (req, res) => {
  const { category, answer, result } = req.body.results;

  const ques = await Ques.find({ category: category });
  //   const user = await User.findByIdAndUpdate(req.user._id, req.body, {
  //     new: true,
  //   });
  res.status(201).json({
    status: "success",
    data: ques,
  });
});
