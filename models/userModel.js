const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { captureRejectionSymbol } = require("nodemailer/lib/xoauth2");
//1-create Schema
const userSchema = new mongoose.Schema(
  {
    Email: {
      type: String,
      unique: true,
      required: [true, "email required"],
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "password required"],
      minlength: [8, "too short password"],
    },
    firstName: {
      type: String,
      trim: true,
      required: [true, "first name required"],
    },
    lastName: {
      type: String,
      trim: true,
      required: [true, "last name required"],
    },
    passwordChangeAt: String,
    passwordResetCode: String,
    passwordResetExpires: Date,
    passwordResetVerified: Boolean,
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },
    active: {
      type: Boolean,
      default: true,
    },
    results: [
      {
        answer: [String],
        result: Number,
        category: String,
      },
    ],
  },
  { timestamps: true }
);
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   //Hashing user password
//   const saltRounds = parseInt(process.env.HASH_PASS, 10);
//   this.password = await bcrypt.hash(this.password, saltRounds);
//   next();
// });

// const setImageURL = (doc) => {
//   if (doc.profileImg) {
//     const imageUrl = `${process.env.BASE_URL}/users/${doc.profileImg}`;
//     doc.profileImg = imageUrl;
//   }
// };
// //findALL , findOne , update
// userSchema.post("init", (doc) => {
//   setImageURL(doc);
// });

// //create
// userSchema.post("save", (doc) => {
//   setImageURL(doc);
// });

//2-create Model
module.exports = mongoose.model("User", userSchema);
