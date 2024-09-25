const asyncHandler = require("express-async-handler");

const ApiError = require("../utils/apiError");

const Ques = require("../models/quesModel");
const User = require("../models/userModel");

exports.answerQuestion = asyncHandler(async (req, res) => {
  // البحث عن المستخدم
  const user = await User.findById(req.user._id);

  if (!user) {
    return next(new ApiError("User not found", 400)); // تغيير حالة الخطأ إلى 400
  }

  const { category, answer } = req.body.results;

  // البحث عن الأسئلة بناءً على الفئة
  const ques = await Ques.find({ category: category }).select("result explain");

  // استخراج المصفوفة الخاصة بـ result لكل عنصر
  const resultsArray = ques.map((q) => q.result);

  const mismatches = [];

  // التأكد من أن طول المصفوفتين متساوي
  if (answer.length === resultsArray.length) {
    answer.forEach((ans, index) => {
      if (ans !== resultsArray[index]) {
        mismatches.push({
          index: index,
          answer: ans,
          result: resultsArray[index],
        });
      }
    });

    // التحقق مما إذا كانت الفئة موجودة في نتائج المستخدم
    if (!Array.isArray(user.results)) {
      if (typeof user.results === "object") {
        // إذا كان results كائنًا، تحويله إلى مصفوفة تحتوي على هذا الكائن
        user.results = [user.results];
      } else {
        // إذا كان نوعه مختلف، تحويله إلى مصفوفة فارغة
        user.results = [];
      }
    }

    const existingCategoryIndex = user.results.findIndex(
      (result) => result.category === category
    );

    if (existingCategoryIndex === -1) {
      // الفئة غير موجودة، يتم الإضافة
      user.results.push({
        category: category,
        answer: answer,
        result: 15 - mismatches.length,
      });
    } else {
      // الفئة موجودة، يتم التعديل
      user.results[existingCategoryIndex].answer = answer;
      user.results[existingCategoryIndex].result = 15 - mismatches.length;
    }

    // حفظ التعديلات على المستخدم
    await user.save();
  } else {
    return next(
      new ApiError("The lengths of answer and results arrays do not match", 400)
    ); // تغيير حالة الخطأ إلى 400
  }
  const data = await User.findById(req.user._id).select("results");

  res.status(201).json({
    status: "success",
    user: data, // إرسال الفروقات
    data: ques, // إرسال الأسئلة
  });
});

exports.getUserCategoriesQuestions = asyncHandler(async (req, res, next) => {
  // جلب المستخدم ونتائج الفئات الخاصة به
  const user = await User.findById(req.user._id).select("results");

  // التحقق من وجود المستخدم
  if (!user) {
    return next(new ApiError("User not found", 400)); // تغيير حالة الخطأ إلى 400
  }

  // التأكد من أن `results` هو مصفوفة تحتوي على عناصر
  if (!Array.isArray(user.results) || user.results.length === 0) {
    return next(new ApiError("No results found for the user", 400));
  }

  // استخراج جميع الفئات من النتائج الخاصة بالمستخدم
  const categories = user.results.map((result) => result.category);

  // البحث في `Ques` عن الأسئلة التي تنتمي إلى الفئات الموجودة
  const questions = await Ques.find({ category: { $in: categories } }).select(
    "result explain category"
  );

  // التحقق من وجود أسئلة للفئات المطلوبة
  if (!questions || questions.length === 0) {
    return next(
      new ApiError("No questions found for the user's categories", 404)
    );
  }

  // إرسال النتائج
  res.status(200).json({
    status: "success",
    user: user,
    questions: questions,
  });
});
