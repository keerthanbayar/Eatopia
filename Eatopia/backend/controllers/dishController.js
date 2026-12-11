const Dish = require("../models/dish");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Accept images only
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error("Only image files are allowed!"), false);
    }
    cb(null, true);
  }
}).single("image");

// Expanded valid categories to include "special" and "snacks"
const VALID_CATEGORIES = ["breakfast", "lunch", "dinner", "special", "snacks", "dessert", "drinks"];

// ======= Add New Dish =======
const addDish = async (req, res) => {
  // Use upload middleware with proper error handling
  upload(req, res, async (err) => {
    if (err) {
      console.error("Upload error:", err);
      return res.status(400).json({ error: "Image upload failed", details: err.message });
    }

    try {
      const { name, price, description, category, special } = req.body;

      // Validate required fields
      if (!name || !price) {
        return res.status(400).json({ error: "Name and price are required" });
      }

      // Validate category
      if (category && !VALID_CATEGORIES.includes(category.toLowerCase())) {
        return res.status(400).json({ 
          error: `Invalid category. Allowed: ${VALID_CATEGORIES.join(", ")}` 
        });
      }

      // Create image path if file was uploaded
      const image = req.file ? `/uploads/${req.file.filename}` : null;

      // Create new dish object
      const dish = new Dish({
        name: name.trim(),
        price: parseFloat(price),
        description: description || "",
        category: category.toLowerCase(),
        image,
        // Add special field if it exists
        ...(special && { special: special === "true" })
      });

      // Save to database
      await dish.save();
      
      // Return success with dish data
      res.status(201).json({ 
        message: "Dish added successfully", 
        dish 
      });
    } catch (error) {
      console.error("Database error:", error);
      res.status(500).json({ 
        error: "Failed to add dish", 
        details: error.message 
      });
    }
  });
};

// ======= Get All Dishes =======
const getAllDishes = async (req, res) => {
  try {
    const dishes = await Dish.find().sort({ createdAt: -1 });
    res.status(200).json(dishes);
  } catch (error) {
    console.error("Error fetching dishes:", error);
    res.status(500).json({ 
      error: "Failed to fetch dishes", 
      details: error.message 
    });
  }
};

// ======= Get Single Dish by ID =======
const getDishById = async (req, res) => {
  try {
    const dish = await Dish.findById(req.params.id);
    if (!dish) return res.status(404).json({ message: "Dish not found" });
    res.status(200).json(dish);
  } catch (error) {
    console.error("Error fetching dish:", error);
    res.status(500).json({ 
      error: "Error fetching dish", 
      details: error.message 
    });
  }
};

// ======= Update Dish =======
const updateDish = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      console.error("Upload error on update:", err);
      return res.status(400).json({ 
        error: "Image upload failed", 
        details: err.message 
      });
    }

    try {
      const { id } = req.params;
      const { name, price, description, category, special } = req.body;

      // Check if dish exists
      const existingDish = await Dish.findById(id);
      if (!existingDish) {
        return res.status(404).json({ message: "Dish not found" });
      }

      // Validate category if provided
      if (category && !VALID_CATEGORIES.includes(category.toLowerCase())) {
        return res.status(400).json({ 
          error: `Invalid category. Allowed: ${VALID_CATEGORIES.join(", ")}` 
        });
      }

      // Prepare update data
      const updatedData = { 
        name: name?.trim(), 
        price: price ? parseFloat(price) : existingDish.price,
        description,
        category: category?.toLowerCase()
      };

      // Handle special field
      if (special !== undefined) {
        updatedData.special = special === "true";
      }

      // Handle image update
      if (req.file) {
        updatedData.image = `/uploads/${req.file.filename}`;

        // Delete old image if it exists
        if (existingDish.image) {
          const oldImagePath = path.join(__dirname, '..', existingDish.image);
          fs.unlink(oldImagePath, (err) => {
            if (err) console.error("Failed to delete old image:", err.message);
          });
        }
      }

      // Update dish in database
      const updatedDish = await Dish.findByIdAndUpdate(id, updatedData, {
        new: true,
        runValidators: true
      });

      res.status(200).json({ 
        message: "Dish updated successfully", 
        dish: updatedDish 
      });
    } catch (error) {
      console.error("Update error:", error);
      res.status(500).json({ 
        error: "Failed to update dish", 
        details: error.message 
      });
    }
  });
};

// ======= Delete Dish =======
const deleteDish = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find dish by ID
    const deletedDish = await Dish.findByIdAndDelete(id);

    // If dish not found, return error
    if (!deletedDish) {
      return res.status(404).json({ message: "Dish not found" });
    }

    // Delete associated image file if it exists
    if (deletedDish.image) {
      const imagePath = path.join(__dirname, '..', deletedDish.image);
      fs.unlink(imagePath, (err) => {
        if (err) console.error("Error deleting image file:", err.message);
      });
    }

    // Return success response
    res.status(200).json({ 
      message: "Dish deleted successfully", 
      dish: deletedDish 
    });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ 
      error: "Failed to delete dish", 
      details: error.message 
    });
  }
};

module.exports = {
  addDish,
  getAllDishes,
  getDishById,
  updateDish,
  deleteDish
};