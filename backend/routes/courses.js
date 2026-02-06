const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// GET /courses - Fetch all courses
router.get('/', async (req, res) => {
  try {
    // Retrieve all courses from database
    const courses = await Course.find().sort({ createdAt: -1 }); // Sort by newest first

    res.status(200).json({
      success: true,
      count: courses.length,
      courses
    });

  } catch (error) {
    console.error('Fetch courses error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error while fetching courses.' 
    });
  }
});

// GET /courses/:id - Fetch a single course by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Find course by ID
    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ 
        success: false,
        message: 'Course not found.' 
      });
    }

    res.status(200).json({
      success: true,
      course
    });

  } catch (error) {
    console.error('Fetch course error:', error);
    
    // Handle invalid MongoDB ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        success: false,
        message: 'Course not found.' 
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: 'Server error while fetching course.' 
    });
  }
});

module.exports = router;
