const express = require("express");
const router = express.Router();
const {
  addDish,
  getAllDishes,
  getDishById,
  updateDish,
  deleteDish,
} = require("../controllers/dishController");

router.get("/", getAllDishes);
router.get("/:id", getDishById);
router.post("/", addDish);
router.put("/:id", updateDish);
router.delete("/:id", deleteDish);

module.exports = router;