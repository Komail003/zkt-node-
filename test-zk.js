const ZKLib = require("node-zklib");

(async () => {
  const zk = new ZKLib("175.107.239.8", 4370, 20000, 5200);

  // Force UDP
  zk.isTCP = false;
  zk.isUDP = true;
  zk.zkTcp = null;

  try {
    console.log("Connecting...");
    await zk.createSocket();
    console.log("Connected");

    console.log("Fetching users...");
    const users = await zk.getUsers();
    console.log("Users count:", users?.data?.length || 0);

    console.log("Fetching attendances...");
    const logs = await zk.getAttendances();
    console.log("Logs count:", logs?.data?.length || 0);
  } catch (err) {
    console.error("FAILED:", err.message);
  } finally {
    try {
      await zk.disconnect();
    } catch (_) {}
  }
})();
