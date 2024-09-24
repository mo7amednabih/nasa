const mongoose = require("mongoose");

//1-create Schema
const quesSchema = new mongoose.Schema(
  {
    ques: {
      type: String,
      trim: true,
      required: [true, "question required"],
    },
    result1: { type: String },
    result2: { type: String },
    result3: { type: String },
    result4: { type: String },
    result: {
      type: String,
    },
    explain: {
      type: String,
    },
    category: {
      type: String,
    },
  },
  { timestamps: true }
);

//2-create Model
module.exports = mongoose.model("Ques", quesSchema);
