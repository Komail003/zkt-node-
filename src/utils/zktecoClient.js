const { ZKLib } = require("node-zklib");

const getZKLogs = async (ip, port = 4370) => {
  const zkInstance = new ZKLib(ip, port, 10000); // IP, Port, timeout

  try {
    // Connect to the device
    await zkInstance.createSocket();
    await zkInstance.getInfo();

    console.log("Device info:", zkInstance.deviceInfo);

    // Get all users
    const users = await zkInstance.getUsers();
    console.log("Users:", users);

    // Get attendance logs
    const logs = await zkInstance.getAttendance();
    console.log("Attendance logs:", logs);

    await zkInstance.disconnect();
    return { users, logs };
  } catch (err) {
    console.error("ZKTeco error:", err);
    return { error: err.message };
  }
};

module.exports = { getZKLogs };
