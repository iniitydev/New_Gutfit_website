
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-evergreen">404</h1>
        <p className="text-2xl md:text-3xl font-light text-gray-800 mt-4">
          Sorry, the page you're looking for cannot be found.
        </p>
        <p className="mt-2 text-gray-500">
          Let's get you back on a healthier path.
        </p>
        <Link 
          to="/" 
          className="mt-8 inline-block bg-evergreen text-brand-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
