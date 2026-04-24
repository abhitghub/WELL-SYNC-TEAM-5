const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, trim: true, default: "" },
    bio: { type: String, trim: true, default: "" },
    image: { type: String, default: "" }, // filename stored in uploads/
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
