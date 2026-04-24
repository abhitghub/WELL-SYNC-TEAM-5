const express = require("express");
const router = express.Router();

const AntibioticLog = require("../models/AntibioticLog");

// TEST: GET http://localhost:5000/api/antibiotics/test
router.get("/test", (req, res) => {
  return res.json({ message: "Antibiotics route working ✅" });
});

// GET logs for a user
// GET http://localhost:5000/api/antibiotics/:userId
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const logs = await AntibioticLog.find({ userId }).sort({ createdAt: -1 });
    return res.json({ logs });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// ADD a new antibiotic log for a user
// POST http://localhost:5000/api/antibiotics/:userId
// Body example:
// {
//   "drugName": "Amoxicillin",
//   "dosage": "500mg",
//   "days": 5,
//   "startDate": "2026-03-11"
// }
router.post("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { drugName, dosage, days, startDate } = req.body;

    if (!drugName || !dosage || !days || !startDate) {
      return res.status(400).json({
        error: "drugName, dosage, days, startDate are required",
      });
    }

    const log = await AntibioticLog.create({
      userId,
      drugName,
      dosage,
      days,
      startDate,
    });

    return res.status(201).json({ log });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

module.exports = router;