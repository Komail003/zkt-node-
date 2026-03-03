const prisma = require("../config/prisma");

const logAttendance = async ({ deviceSerial, deviceIp, userDeviceId, timestamp }) => {
  // Find or create device
  let device = await prisma.device.findUnique({ where: { serialNumber: deviceSerial } });
  if (!device) {
    device = await prisma.device.create({ data: { serialNumber: deviceSerial, ipAddress: deviceIp } });
  } else if (device.ipAddress !== deviceIp) {
    device = await prisma.device.update({ where: { id: device.id }, data: { ipAddress: deviceIp } });
  }

  // Find user
  const user = await prisma.user.findUnique({ where: { deviceUserId: userDeviceId } });
  if (!user) return { error: "User not found" };

  const attendanceTime = new Date(timestamp);

  // Prevent duplicates
  const existing = await prisma.attendance.findUnique({
    where: { deviceId_userId_timestamp: { deviceId: device.id, userId: user.id, timestamp: attendanceTime } },
  });

  if (existing) return { message: "Attendance already logged" };

  // Create attendance
  const attendance = await prisma.attendance.create({
    data: { deviceId: device.id, userId: user.id, timestamp: attendanceTime },
  });

  return { message: "Attendance logged", attendance };
};

module.exports = { logAttendance };
