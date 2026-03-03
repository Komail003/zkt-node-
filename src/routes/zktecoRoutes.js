const express = require("express");
const { getZKLogs } = require("../utils/zktecoClient");

const router = express.Router();

// GET /api/zkteco/:ip/logs
router.get("/:ip/logs", async (req, res) => {
  const { ip } = req.params;

  if (!ip) return res.status(400).json({ error: "Device IP is required" });

  const result = await getZKLogs(ip);

  if (result.error) return res.status(500).json({ error: result.error });

  res.json(result);
});

module.exports = router;
