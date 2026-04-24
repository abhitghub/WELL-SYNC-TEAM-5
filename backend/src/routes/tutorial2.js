const express = require("express");
const router = express.Router();

const Patient = require("../models/Patient");

// Helpers
const countVerified = (logs = []) => logs.filter((l) => l.verified === true).length;
const countRisky = (logs = []) => logs.filter((l) => l.verified === false).length;

// ✅ CREATE (Manual): Add one patient from frontend form
// POST http://localhost:5000/api/tutorial2/patient
router.post("/patient", async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    return res.status(201).json({ patient });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
});

// ✅ READ (Full List): Fetch all patients (used to show before/after in UI)
// GET http://localhost:5000/api/tutorial2/patients
router.get("/patients", async (req, res) => {
  try {
    const patients = await Patient.find({}).sort({ createdAt: -1 });
    return res.json({ patients });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// ✅ SEED (Optional): Insert 5 default patients for quick demo
// POST http://localhost:5000/api/tutorial2/seed
router.post("/seed", async (req, res) => {
  try {
    const patients = [
      {
        name: "Arjun Kumar",
        age: 21,
        locality: "Chennai",
        allergies: ["Penicillin"],
        antibioticLogs: [
          { drugName: "Amoxicillin", dose: "500mg", days: 5, startDate: "2026-03-01", verified: true },
          { drugName: "Azithromycin", dose: "250mg", days: 3, startDate: "2026-02-15", verified: true }
        ],
        adherence: 90
      },
      {
        name: "Meera Iyer",
        age: 22,
        locality: "Tambaram",
        allergies: ["Dust"],
        antibioticLogs: [
          { drugName: "Ciprofloxacin", dose: "500mg", days: 5, startDate: "2026-03-02", verified: true },
          { drugName: "Doxycycline", dose: "100mg", days: 7, startDate: "2026-02-10", verified: false }
        ],
        adherence: 74
      },
      {
        name: "Rohit Sharma",
        age: 21,
        locality: "Vandalur",
        allergies: [],
        antibioticLogs: [
          { drugName: "Metronidazole", dose: "400mg", days: 5, startDate: "2026-02-20", verified: false },
          { drugName: "Cefixime", dose: "200mg", days: 5, startDate: "2026-01-25", verified: true }
        ],
        adherence: 70
      },
      {
        name: "Sneha Das",
        age: 23,
        locality: "Chromepet",
        allergies: ["Sulfa"],
        antibioticLogs: [
          { drugName: "Amoxicillin", dose: "500mg", days: 5, startDate: "2026-03-01", verified: false },
          { drugName: "Azithromycin", dose: "250mg", days: 3, startDate: "2026-02-18", verified: false }
        ],
        adherence: 45
      },
      {
        name: "Vikram Singh",
        age: 22,
        locality: "Guindy",
        allergies: ["Pollen"],
        antibioticLogs: [
          { drugName: "Ceftriaxone", dose: "1g", days: 3, startDate: "2026-02-12", verified: true },
          { drugName: "Amoxicillin", dose: "500mg", days: 5, startDate: "2026-01-10", verified: true }
        ],
        adherence: 94
      }
    ];

    // Clear & seed for repeatable results (optional feature)
    await Patient.deleteMany({});
    await Patient.insertMany(patients);

    return res.json({ message: "Seeded 5 patients ✅", count: patients.length });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// ✅ CRUD Ops (Update/Read/Delete) + Before/After required outputs
// POST http://localhost:5000/api/tutorial2/run-ops
router.post("/run-ops", async (req, res) => {
  try {
    // -------------------- UPDATE --------------------
    // Rule: +5 adherence for patients with >=2 verified logs and adherence < 95

    const allBefore = await Patient.find({}).lean();

    const updateBefore = allBefore
      .filter((p) => p.adherence < 95 && countVerified(p.antibioticLogs) >= 2)
      .map((p) => ({
        name: p.name,
        adherence: p.adherence,
        verifiedCount: countVerified(p.antibioticLogs),
      }));

    const candidates = await Patient.find({ adherence: { $lt: 95 } });
    for (const p of candidates) {
      if (countVerified(p.antibioticLogs) >= 2) {
        p.adherence = Math.min(100, p.adherence + 5);
        await p.save();
      }
    }

    const allAfterUpdate = await Patient.find({}).lean();

    const updateAfter = allAfterUpdate
      .filter((p) => countVerified(p.antibioticLogs) >= 2)
      .map((p) => ({
        name: p.name,
        adherence: p.adherence,
        verifiedCount: countVerified(p.antibioticLogs),
      }));

    // -------------------- READ --------------------
    // Rule: risky usage (verified=false at least one) AND adherence < 75

    const readCandidates = allAfterUpdate.filter((p) => p.adherence < 75);

    const riskyLowAdherence = readCandidates
      .filter((p) => countRisky(p.antibioticLogs) >= 1)
      .map((p) => ({
        name: p.name,
        adherence: p.adherence,
        riskyCount: countRisky(p.antibioticLogs),
      }));

    // -------------------- DELETE --------------------
    // Rule: delete patients with >1 risky log AND adherence < 50

    const deleteBeforeList = await Patient.find({ adherence: { $lt: 50 } }).lean();

    const deleteBefore = deleteBeforeList
      .filter((p) => countRisky(p.antibioticLogs) > 1)
      .map((p) => ({
        name: p.name,
        adherence: p.adherence,
        riskyCount: countRisky(p.antibioticLogs),
      }));

    // perform deletion
    for (const d of deleteBefore) {
      await Patient.deleteOne({ name: d.name });
    }

    const remaining = await Patient.find({}).lean();
    const deleteAfter = remaining.map((p) => ({
      name: p.name,
      adherence: p.adherence,
      verifiedCount: countVerified(p.antibioticLogs),
      riskyCount: countRisky(p.antibioticLogs),
    }));

    return res.json({
      allPatientsBefore: allBefore.map((p) => ({
        name: p.name,
        age: p.age,
        locality: p.locality,
        adherence: p.adherence,
        verifiedCount: countVerified(p.antibioticLogs),
        riskyCount: countRisky(p.antibioticLogs),
      })),
      update: { before: updateBefore, after: updateAfter },
      read: { riskyLowAdherence },
      delete: { before: deleteBefore, after: deleteAfter },
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

module.exports = router;