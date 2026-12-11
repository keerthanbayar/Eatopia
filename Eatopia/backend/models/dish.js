// backend/models/Dish.js
const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 }, description: { type: String, default: "" },
  category: { 
    type: String,
    enum: ["breakfast", "lunch", "dinner", "special", "snacks", "dessert", "drinks"],
    default: "lunch",
  },
  image: { type: String },
  special: { type: Boolean, default: false }
}, { timestamps: true });

// THIS LINE IS CRUCIAL AND MUST BE PRESENT
// It compiles the schema into a model and makes it available for other files to use.
module.exports = mongoose.model('Dish', dishSchema);