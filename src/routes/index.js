const authRoutes = require("../module/auth/routes");

const express = require("express");
const router = express.Router();
const os = require("node:os");

router.use("/api/v1/auth", authRoutes);

router.get("/api/v1", (req, res) => {
  res.send({
    test: "Test1",
    server: os.version(),
    platform: os.platform(),
    machine: os.cpus(),
  });
});
router.get("/", (req, res) => {
  res.send("Server Active!");
});
module.exports = router;
