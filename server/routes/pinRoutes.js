const express = require("express");
const router = express.Router();

const {
  createPin,
  getPins,
  getPinById,
  deletePin,
} = require("../controllers/pinController");
const protect = require("../middleware/authMiddleware");

router.get("/", getPins);
router.post("/", protect, createPin);
router.delete("/:id", protect, deletePin);
router.get("/:id", getPinById);

module.exports = router;