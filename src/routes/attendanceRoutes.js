const express = require("express");
const { createAttendance } = require("../controllers/attendanceController");

const router = express.Router();

// POST /api/attendance
router.post("/", createAttendance);

module.exports = router;
