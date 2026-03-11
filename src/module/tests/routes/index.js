const companyController = require("../controllers/companyController");
const userLogController = require("../controllers/userLogController");
const permissionController = require("../controllers/permissionController");
const moduleController = require("../controllers/moduleController")
const roleController = require("../controllers/roleController");
const userController = require("../controllers/userController");
const userLoginController = require("../controllers/userLoginController");
const userRoleController = require("../controllers/userRoleController");

const express = require("express");
const router = express.Router();

router.get("/company", companyController.readAll);
router.get("/userlog", userLogController.readAll);
router.get("/permission", permissionController.readAll);
router.get("/module", moduleController.readAll);
router.get("/role", roleController.readAll);
router.get("/user", userController.readAll);
router.get("/data-login", userLoginController.readAll);
router.get("/user-role", userRoleController.readAll);

module.exports = router;
