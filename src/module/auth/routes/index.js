const express = require("express");
const AuthController = require("../controllers/authController");
const { authentication } = require("../../../middlewares/authentication");
const router = express.Router();

router.get("/", AuthController.readAll);
router.post("/login", AuthController.login);
router.post("/select-role", authentication, AuthController.selectRole);
router.post("/logout", authentication, AuthController.logout);

module.exports = router;
