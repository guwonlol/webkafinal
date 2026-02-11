const express = require("express");
const controller = require("../controllers/taskController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, controller.getAll);
router.post("/", auth, controller.create);
router.put("/:id", auth, controller.update);
router.patch("/:id/status", auth, controller.updateStatus);
router.delete("/:id", auth, controller.remove);

module.exports = router;
