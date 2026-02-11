const express = require("express");
const controller = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/users", auth, controller.getAllUsers);

module.exports = router;
