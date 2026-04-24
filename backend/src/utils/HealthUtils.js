const chalk = require("chalk");
const moment = require("moment");
const axios = require("axios");

// ✅ Math operation: calculate adherence percentage
function calculateAdherence(takenDoses, totalDoses) {
  if (typeof takenDoses !== "number" || typeof totalDoses !== "number") {
    throw new Error("takenDoses and totalDoses must be numbers");
  }
  if (totalDoses <= 0) throw new Error("totalDoses must be > 0");
  if (takenDoses < 0) throw new Error("takenDoses cannot be negative");

  return Math.round((takenDoses / totalDoses) * 100);
}

// ✅ Date/time operation using moment
function getCurrentTime() {
  return moment().format("DD-MM-YYYY hh:mm:ss A");
}

function getNextReminder(hoursFromNow = 6) {
  if (typeof hoursFromNow !== "number" || hoursFromNow <= 0) {
    throw new Error("hoursFromNow must be a positive number");
  }
  return moment().add(hoursFromNow, "hours").format("DD-MM-YYYY hh:mm A");
}

// ✅ Colorful logs using chalk
function logSuccess(msg) {
  console.log(chalk.green.bold("✅ " + msg));
}

function logWarning(msg) {
  console.log(chalk.yellow.bold("⚠️ " + msg));
}

function logError(msg) {
  console.log(chalk.red.bold("❌ " + msg));
}

// ✅ Axios operation (demo API call)
async function checkInternetOrAPI() {
  try {
    const res = await axios.get("https://api.github.com");
    return res.status; // 200 if success
  } catch (err) {
    throw new Error("Axios request failed (no internet or blocked network)");
  }
}

module.exports = {
  calculateAdherence,
  getCurrentTime,
  getNextReminder,
  logSuccess,
  logWarning,
  logError,
  checkInternetOrAPI,
};