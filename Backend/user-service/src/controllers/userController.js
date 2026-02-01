const UserProfile = require("../models/UserProfile");

// CREATE or UPDATE PROFILE
exports.saveProfile = async (req, res) => {
  const { userId, name, email, phone } = req.body;

  let profile = await UserProfile.findOne({ userId });

  if (profile) {
    profile.name = name;
    profile.email = email;
    profile.phone = phone;
    await profile.save();
    return res.json("Profile updated");
  }

  profile = new UserProfile({ userId, name, email, phone });
  await profile.save();
  res.json("Profile created");
};

// GET PROFILE BY USER ID
exports.getProfile = async (req, res) => {
  const userId = req.params.userId;
  const profile = await UserProfile.findOne({ userId });

  if (!profile) {
    return res.status(404).json("Profile not found");
  }

  res.json(profile);
};

// ✅ GET ALL PROFILES (THIS WAS MISSING / WRONG)
exports.getAllProfiles = async (req, res) => {
  try {
    const profiles = await UserProfile.find();
    res.json(profiles);
  } catch (error) {
    res.status(500).json("Server error");
  }
};
