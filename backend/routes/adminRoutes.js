const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const requireOwner = require("../middleware/requireOwner");

router.use(requireOwner);

router.get("/dashboard", adminController.getDashboard);
router.get("/users", adminController.getUsers);
router.get("/courses", adminController.getCourses);
router.get("/analytics", adminController.getAnalytics);

module.exports = router;
