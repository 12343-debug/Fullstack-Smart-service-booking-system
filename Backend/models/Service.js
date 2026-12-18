
const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  icon: {
    type: String,  
    required: true,
    trim: true,
  },
  image: {
    type: String,  
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  estimatedDuration: {
    type: String,
    required: true,
    trim: true,
    default: "60 mins",
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 4.7,
  },
  reviewCount: {
    type: Number,
    min: 0,
    default: 48,
  },
});

module.exports = mongoose.model("Service",serviceSchema);
