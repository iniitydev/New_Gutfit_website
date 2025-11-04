
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-evergreen text-beige">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-brand-white tracking-tight">gutfit</h3>
            <p className="mt-2 text-sm text-gray-300">Movement. Nutrition. Balance.</p>
          </div>
          <div>
            <h4 className="font-bold text-brand-white">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/courses" className="text-gray-300 hover:text-brand-white transition-colors">Courses</Link></li>
              <li><Link to="/app" className="text-gray-300 hover:text-brand-white transition-colors">Fitness App</Link></li>
              <li><Link to="/coaching" className="text-gray-300 hover:text-brand-white transition-colors">1-on-1 Coaching</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-brand-white">Company</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-300 hover:text-brand-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-brand-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-brand-white">Follow Us</h4>
            <div className="mt-4 flex space-x-4">
              {/* Add social icons here */}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Gutfit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
