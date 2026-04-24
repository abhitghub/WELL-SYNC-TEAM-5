const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const Profile = require("../models/Profile");

// Get current user's profile
// req.user is populated by verifyToken middleware (decoded Supabase JWT)
router.get("/me", verifyToken, async (req, res) => {
  try {
    // In Supabase, the user ID is stored in the 'id' field of the client object or 'sub' in JWT
    const userId = req.user.id || req.user.sub;
    const profile = await Profile.findOne({ userId });
    if (!profile) return res.status(404).json({ error: "Profile not found" });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update profile
router.post("/update", verifyToken, async (req, res) => {
  try {
    const { allergies, conditions, weight, height, bloodGroup } = req.body;
    const userId = req.user.id || req.user.sub;
    let profile = await Profile.findOne({ userId });

    if (!profile) {
      profile = new Profile({ userId });
    }

    profile.allergies = allergies || profile.allergies;
    profile.conditions = conditions || profile.conditions;
    profile.weight = weight !== undefined ? weight : profile.weight;
    profile.height = height !== undefined ? height : profile.height;
    if (bloodGroup !== undefined) profile.bloodGroup = bloodGroup;

    await profile.save();
    res.json({ message: "Profile updated successfully", profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;