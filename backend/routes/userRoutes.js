const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const requireOwner = require("../middleware/requireOwner");
const { requireSelfOrOwner } = require("../middleware/requireOwner");

router.get("/", requireOwner, userController.getAllUsers);
router.get("/:id", requireOwner, userController.getUserById);
router.put("/:id", requireSelfOrOwner, userController.updateUser);

module.exports = router;
