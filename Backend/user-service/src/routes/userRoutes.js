const express = require("express");
const router = express.Router();

const {
  saveProfile,
  getProfile,
  getAllProfiles
} = require("../controllers/userController");

router.post("/profile", saveProfile);
router.get("/profile/:userId", getProfile);

router.get("/profiles", getAllProfiles);

module.exports = router;
