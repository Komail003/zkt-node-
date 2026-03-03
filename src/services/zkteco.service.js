const ZKLib = require("node-zklib");

function createDevice() {
  const zk = new ZKLib(
    process.env.ZK_IP,
    Number(process.env.ZK_PORT),
    Number(process.env.ZK_TIMEOUT),
    10200,
  );

  // 🔴 HARD DISABLE TCP (THIS IS REQUIRED)
  zk.isTCP = false;
  zk.isUDP = true;

  // 🔴 PREVENT TCP SOCKET FROM EVER BEING CREATED
  zk.zkTcp = null;

  return zk;
}

async function withDevice(callback) {
  const device = createDevice();

  try {
    // 🔴 This will now use UDP ONLY
    await device.createSocket();
    console.log("Connected via UDP ONLY");
    return await callback(device);
  } catch (err) {
    console.error("ZKTeco Error:", err.message);
    throw err;
  } finally {
    try {
      await device.disconnect();
    } catch (_) {}
  }
}

async function getDeviceInfo() {
  return withDevice(async (device) => {
    return {
      info: await device.getInfo(),
      serial: await device.getSerialNumber(),
      version: await device.getDeviceVersion(),
      platform: await device.getPlatform(),
    };
  });
}

async function getUsers() {
  return withDevice(async (device) => {
    const res = await device.getUsers();
    return res?.data || [];
  });
}

async function getAttendances() {
  return withDevice(async (device) => {
    const res = await device.getAttendances();
    return res?.data || [];
  });
}
async function updateUserByUid(uid, updatedData) {
  return withDevice(async (device) => {
    const res = await device.getUsers();
    const users = res?.data || [];

    const user = users.find((u) => Number(u.uid) === Number(uid));

    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser = {
      ...user,
      ...updatedData,
      uid: user.uid, // NEVER allow UID change
    };

    // Some devices require disable before update
    await device.disableDevice();

    await device.setUser(
      updatedUser.uid,
      updatedUser.name,
      updatedUser.password || "",
      updatedUser.role || 0,
      updatedUser.cardno || 0,
      updatedUser.userId || String(updatedUser.uid),
    );

    await device.enableDevice();

    return updatedUser;
  });
}
module.exports = {
  getDeviceInfo,
  getUsers,
  getAttendances,
  updateUserByUid,
};
