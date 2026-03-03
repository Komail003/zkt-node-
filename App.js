require("dotenv").config();
const express = require("express");
const cors = require("cors");

const {
  getDeviceInfo,
  getUsers,
  getAttendances,
} = require("./src/services/zkteco.service.js");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "ZKTeco API (node-zklib)" });
});

app.get("/device", async (req, res) => {
  try {
    const data = await getDeviceInfo();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch device info",
    });
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await getUsers();
    res.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch users",
    });
  }
});
app.get("/users/:uid", async (req, res) => {
  const userid = req.params.uid;
  console.log("Fetching user with ID:", userid);
  try {
    const users = await getUsers();

    const user = users.find((u) => String(u.uid) === userid);
    console.log("Checking user:", user);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }
    res.json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch users",
    });
  }
});

app.get("/attendances", async (req, res) => {
  try {
    const logs = await getAttendances();
    res.json({
      success: true,
      count: logs.length,
      data: logs,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch attendances",
    });
  }
});

app.put("/users/:uid", async (req, res) => {
  const { uid } = req.params;
  const updateData = req.body;

  try {
    const updatedUser = await updateUserByUid(uid, updateData);

    res.json({
      success: true,
      data: updatedUser,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message || "Failed to update user",
    });
  }
});

const PORT = process.env.PORT || 7000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`),
);
