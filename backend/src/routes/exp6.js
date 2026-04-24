const express = require("express");
const router = express.Router();

const {
  calculateAdherence,
  getCurrentTime,
  getNextReminder,
  checkInternetOrAPI,
} = require("../utils/HealthUtils");

// GET http://localhost:5000/api/exp6/run
router.get("/run", async (req, res) => {
  try {
    // Example inputs (you can change)
    const adherence = calculateAdherence(18, 20);
    const currentTime = getCurrentTime();
    const nextReminder = getNextReminder(6);
    const apiStatus = await checkInternetOrAPI();

    return res.json({
      title: "Ex-6 Custom NPM Module Output",
      adherence,
      currentTime,
      nextReminder,
      apiStatus,
      message: "Ex-6 executed successfully ✅",
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

module.exports = router;