const mongoose = require('mongoose');

// Course Schema Definition
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0 // Price cannot be negative
  },
  image: {
    type: String,
    required: false // Optional but recommended
  }
}, {
  timestamps: true
});

// Virtual property to check if course is free
courseSchema.virtual('isFree').get(function() {
  return this.price === 0;
});

// Ensure virtuals are included when converting to JSON
courseSchema.set('toJSON', { virtuals: true });
courseSchema.set('toObject', { virtuals: true });

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
