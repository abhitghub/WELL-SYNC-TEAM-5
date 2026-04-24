const {
  calculateAdherence,
  getCurrentTime,
  getNextReminder,
  logSuccess,
  logWarning,
  logError,
  checkInternetOrAPI,
} = require("./src/utils/HealthUtils");

async function run() {
  try {
    logSuccess("Smart Health Advisor - Ex6 Custom NPM Module Running");

    // Math operation
    const adherence = calculateAdherence(18, 20);
    logSuccess(`Adherence Calculated: ${adherence}%`);

    if (adherence < 75) logWarning("Low adherence detected! Risk of misuse/AMR.");

    // Date/time operation
    logSuccess(`Current Time: ${getCurrentTime()}`);
    logSuccess(`Next Reminder Time: ${getNextReminder(6)}`);

    // Axios API check
    const status = await checkInternetOrAPI();
    logSuccess(`Axios API Check Success! Status Code: ${status}`);
  } catch (err) {
    logError(err.message);
  }
}

run();