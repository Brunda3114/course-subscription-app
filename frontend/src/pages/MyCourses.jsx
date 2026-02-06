import React, { useState, useEffect } from 'react';
import { subscriptionAPI } from '../utils/api';
import Loading from '../components/Loading';
import { Link } from 'react-router-dom';

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const response = await subscriptionAPI.getMyCourses();
      if (response.data.success) {
        setCourses(response.data.courses);
      }
    } catch (err) {
      setError('Failed to load your courses.');
      console.error('Error fetching my courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Courses</h1>
          <p className="text-gray-600">
            {courses.length === 0
              ? 'You haven\'t subscribed to any courses yet.'
              : `You have ${courses.length} ${courses.length === 1 ? 'course' : 'courses'}`}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Empty State */}
        {courses.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <div className="mb-6">
              <svg
                className="mx-auto h-24 w-24 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No courses yet</h3>
            <p className="text-gray-600 mb-6">Start learning by subscribing to a course!</p>
            <Link to="/" className="btn-primary">
              Browse Courses
            </Link>
          </div>
        ) : (
          /* Course List */
          <div className="space-y-6">
            {courses.map((item) => (
              <div key={item.subscriptionId} className="card">
                <div className="flex flex-col md:flex-row">
                  {/* Course Image */}
                  <div className="md:w-64 h-48 md:h-auto overflow-hidden flex-shrink-0">
                    <img
                      src={item.course.image || 'https://via.placeholder.com/400x300?text=Course'}
                      alt={item.course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Course Info */}
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {item.course.title}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {item.course.description}
                        </p>
                      </div>
                    </div>

                    {/* Subscription Details */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">Price Paid:</span>
                        <span className="font-semibold text-gray-900">
                          {item.pricePaid === 0 ? (
                            <span className="text-green-600">FREE</span>
                          ) : (
                            `₹${item.pricePaid}`
                          )}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">Subscribed on:</span>
                        <span className="font-semibold text-gray-900">
                          {formatDate(item.subscribedAt)}
                        </span>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-4">
                      <Link
                        to={`/course/${item.course._id}`}
                        className="btn-primary inline-block"
                      >
                        View Course
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
