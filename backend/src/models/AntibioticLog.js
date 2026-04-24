const mongoose = require("mongoose");

const AntibioticLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    drugName: { type: String, required: true },
    dosage: { type: String, required: true },
    days: { type: Number, required: true },
    startDate: { type: String, required: true }, // keep simple
  },
  { timestamps: true }
);

module.exports = mongoose.model("AntibioticLog", AntibioticLogSchema);