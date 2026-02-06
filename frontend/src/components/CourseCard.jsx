import React from 'react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
  const { _id, title, description, price, image } = course;
  const isFree = price === 0;

  return (
    <Link to={`/course/${_id}`} className="block">
      <div className="card h-full flex flex-col">
        {/* Course Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={image || 'https://via.placeholder.com/400x300?text=Course+Image'}
            alt={title}
            className="w-full h-full object-cover"
          />
          {/* Price Badge */}
          <div className="absolute top-4 right-4">
            {isFree ? (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                FREE
              </span>
            ) : (
              <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                ₹{price}
              </span>
            )}
          </div>
        </div>

        {/* Course Info */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
            {description}
          </p>
          
          {/* CTA */}
          <div className="mt-auto">
            <button className="w-full btn-primary">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
