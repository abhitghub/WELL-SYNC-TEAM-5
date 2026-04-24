const mongoose = require("mongoose");
require("dotenv").config();

const clearUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_health_advisor");
    const User = require("../src/models/User");
    const Profile = require("../src/models/Profile");
    
    await User.deleteMany({});
    await Profile.deleteMany({});
    
    console.log("✅ All users and profiles have been cleared. You can now start fresh.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error clearing database:", err.message);
    process.exit(1);
  }
};

clearUsers();
