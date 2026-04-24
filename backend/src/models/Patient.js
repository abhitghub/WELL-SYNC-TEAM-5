const mongoose = require("mongoose");

const antibioticLogSchema = new mongoose.Schema(
  {
    drugName: { type: String, required: true },
    dose: { type: String, required: true },
    days: { type: Number, required: true },
    startDate: { type: String, required: true }, // keep simple for tutorial
    verified: { type: Boolean, default: false }  // false = risky/unverified usage
  },
  { _id: false }
);

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    age: { type: Number, required: true },
    locality: { type: String, required: true },
    allergies: { type: [String], default: [] },

    antibioticLogs: {
      type: [antibioticLogSchema],
      validate: [arr => arr.length >= 2, "At least 2 antibiotic logs required"]
    },

    adherence: { type: Number, required: true } // like attendance %
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);