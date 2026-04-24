const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, 
  },
  password: {
    type: String,
    required: true,
  },
  proPic: {
    type: String,
    default: "",
  },
  bio: {
    type: String,
    default: " Wardrobe user",
  },
  userType: {
    type: String,
    default: "User",
  },
}, { timestamps: true }); // adds createdAt and updatedAt automatically

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;

