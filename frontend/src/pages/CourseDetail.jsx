import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseAPI, subscriptionAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountedPrice, setDiscountedPrice] = useState(0);
  const [subscribing, setSubscribing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await courseAPI.getById(id);
      if (response.data.success) {
        setCourse(response.data.course);
        setDiscountedPrice(response.data.course.price);
      }
    } catch (err) {
      setError('Failed to load course details.');
      console.error('Error fetching course:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPromo = () => {
    if (promoCode.trim() === 'BFSALE25') {
      const discount = course.price * 0.5;
      setDiscountedPrice(course.price - discount);
      setPromoApplied(true);
      setError('');
    } else {
      setError('Invalid promo code');
      setPromoApplied(false);
      setDiscountedPrice(course.price);
    }
  };

  const handleSubscribe = async () => {
    // Check authentication
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    setError('');
    setSuccessMessage('');
    setSubscribing(true);

    try {
      const subscriptionData = {
        courseId: course._id,
      };

      // Add promo code only for paid courses
      if (course.price > 0) {
        if (!promoApplied) {
          setError('Please apply promo code for paid courses');
          setSubscribing(false);
          return;
        }
        subscriptionData.promoCode = promoCode;
      }

      const response = await subscriptionAPI.subscribe(subscriptionData);
      
      if (response.data.success) {
        setSuccessMessage(response.data.message);
        setTimeout(() => {
          navigate('/my-courses');
        }, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Subscription failed. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Course not found</p>
      </div>
    );
  }

  const isFree = course.price === 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Course Image */}
          <div className="h-96 overflow-hidden">
            <img
              src={course.image || 'https://via.placeholder.com/1200x600?text=Course+Image'}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Course Content */}
          <div className="p-8">
            {/* Title and Price */}
            <div className="flex justify-between items-start mb-6">
              <h1 className="text-4xl font-bold text-gray-900 flex-1">
                {course.title}
              </h1>
              <div className="ml-6">
                {isFree ? (
                  <span className="bg-green-500 text-white px-6 py-2 rounded-full text-lg font-bold">
                    FREE
                  </span>
                ) : (
                  <div className="text-right">
                    {promoApplied && (
                      <p className="text-gray-500 line-through text-sm">₹{course.price}</p>
                    )}
                    <span className="bg-primary-600 text-white px-6 py-2 rounded-full text-lg font-bold">
                      ₹{promoApplied ? discountedPrice : course.price}
                    </span>
                    {promoApplied && (
                      <p className="text-green-600 text-sm mt-1 font-semibold">50% OFF Applied!</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">About This Course</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{course.description}</p>
            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            {/* Subscription Section */}
            <div className="border-t pt-6">
              {/* Paid Course - Promo Code */}
              {!isFree && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Promo Code (Required for Paid Courses)
                  </label>
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="Enter BFSALE25"
                      className="input-field flex-1"
                      disabled={promoApplied}
                    />
                    <button
                      onClick={handleApplyPromo}
                      disabled={promoApplied}
                      className="btn-secondary whitespace-nowrap"
                    >
                      {promoApplied ? '✓ Applied' : 'Apply Promo Code'}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    💡 Use code <strong>BFSALE25</strong> for 50% discount
                  </p>
                </div>
              )}

              {/* Subscribe Button */}
              <button
                onClick={handleSubscribe}
                disabled={subscribing || (!isFree && !promoApplied)}
                className="w-full btn-primary text-lg py-3"
              >
                {subscribing ? 'Subscribing...' : 'Subscribe Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
