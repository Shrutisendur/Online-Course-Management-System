const mongoose = require("mongoose");

const userProfileSchema = new mongoose.Schema({
  userId: {
    type: Number,
    required: true,
    unique: true
  },
  name: String,
  email: String,
  phone: String
});

// ✅ THIS LINE IS CRITICAL
module.exports = mongoose.model("UserProfile", userProfileSchema);
