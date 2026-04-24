const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    bloodGroup: { type: String, default: "O+" },
    height: { type: Number, default: 0 },
    weight: { type: Number, default: 0 },
    allergies: { type: [String], default: [] },
    conditions: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", ProfileSchema);