const express = require("express");
const controller = require("../controllers/categoryController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, controller.getAll);
router.get("/my-categories", auth, controller.getUserCategories);
router.post("/", auth, controller.create);
router.delete("/:id", auth, controller.remove);

module.exports = router;
