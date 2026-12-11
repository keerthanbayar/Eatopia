const mongoose = require('mongoose');
const chefSchema = new mongoose.Schema({
  name: String,
  address: String,
  speciality: String,
  experience: String,
  role: String
});
module.exports = mongoose.model("Chef", chefSchema);