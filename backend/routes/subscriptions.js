const express = require('express');
const router = express.Router();
const Subscription = require('../models/Subscription');
const Course = require('../models/Course');
const authMiddleware = require('../middleware/auth');

// POST /subscribe - Subscribe to a course (Protected route)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { courseId, promoCode } = req.body;
    const userId = req.user.userId; // Get userId from JWT token

    // Validation: Check if courseId is provided
    if (!courseId) {
      return res.status(400).json({ 
        success: false,
        message: 'Course ID is required.' 
      });
    }

    // Find the course
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ 
        success: false,
        message: 'Course not found.' 
      });
    }

    // Check if user is already subscribed to this course
    const existingSubscription = await Subscription.findOne({ 
      userId, 
      courseId 
    });
    
    if (existingSubscription) {
      return res.status(400).json({ 
        success: false,
        message: 'You are already subscribed to this course.' 
      });
    }

    // SUBSCRIPTION LOGIC based on course type
    let pricePaid = course.price;

    // If course is FREE
    if (course.price === 0) {
      // Allow instant subscription (no promo required)
      const subscription = new Subscription({
        userId,
        courseId,
        pricePaid: 0
      });

      await subscription.save();

      return res.status(201).json({
        success: true,
        message: 'Successfully subscribed to free course!',
        subscription: {
          courseId: subscription.courseId,
          courseName: course.title,
          pricePaid: subscription.pricePaid,
          subscribedAt: subscription.subscribedAt
        }
      });
    }

    // If course is PAID
    if (course.price > 0) {
      // Ensure promo code is provided for paid courses
      if (!promoCode) {
        return res.status(400).json({ 
          success: false,
          message: 'Promo code is required for paid courses.' 
        });
      }

      // Validate promo code
      const validPromoCode = process.env.PROMO_CODE || 'BFSALE25';
      const discountPercent = parseInt(process.env.PROMO_DISCOUNT) || 50;

      if (promoCode !== validPromoCode) {
        return res.status(400).json({ 
          success: false,
          message: 'Invalid promo code.' 
        });
      }

      // Calculate discounted price (mock payment)
      pricePaid = course.price - (course.price * discountPercent / 100);

      const subscription = new Subscription({
        userId,
        courseId,
        pricePaid
      });

      await subscription.save();

      return res.status(201).json({
        success: true,
        message: `Successfully subscribed! You saved ${discountPercent}% with promo code ${validPromoCode}.`,
        subscription: {
          courseId: subscription.courseId,
          courseName: course.title,
          originalPrice: course.price,
          pricePaid: subscription.pricePaid,
          discount: `${discountPercent}%`,
          subscribedAt: subscription.subscribedAt
        }
      });
    }

  } catch (error) {
    console.error('Subscription error:', error);
    
    // Handle duplicate subscription error
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false,
        message: 'You are already subscribed to this course.' 
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: 'Server error during subscription.' 
    });
  }
});

// GET /my-courses - Get all courses the authenticated user subscribed to
router.get('/my-courses', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    // Find all subscriptions for this user and populate course details
    const subscriptions = await Subscription.find({ userId })
      .populate('courseId') // Populate course details
      .sort({ subscribedAt: -1 }); // Sort by newest first

    // Map subscriptions to include course info
    const myCourses = subscriptions.map(sub => ({
      subscriptionId: sub._id,
      course: sub.courseId,
      pricePaid: sub.pricePaid,
      subscribedAt: sub.subscribedAt
    }));

    res.status(200).json({
      success: true,
      count: myCourses.length,
      courses: myCourses
    });

  } catch (error) {
    console.error('Fetch my courses error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error while fetching your courses.' 
    });
  }
});

module.exports = router;
