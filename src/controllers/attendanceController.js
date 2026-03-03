const attendanceService = require("../services/attendanceService");

const createAttendance = async (req, res) => {
  try {
    const { deviceSerial, deviceIp, userDeviceId, timestamp } = req.body;
    if (!deviceSerial || !userDeviceId || !timestamp) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await attendanceService.logAttendance({ deviceSerial, deviceIp, userDeviceId, timestamp });

    if (result.error) return res.status(404).json({ error: result.error });
    res.status(201).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { createAttendance };
