
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NavItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block py-2 px-3 text-brand-black hover:text-evergreen transition-colors duration-300 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-evergreen after:transform after:scale-x-0 after:origin-left after:transition-transform after:duration-300 ${isActive ? 'after:scale-x-100' : 'hover:after:scale-x-100'}`
    }
  >
    {children}
  </NavLink>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-beige/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="text-3xl font-serif font-bold text-evergreen tracking-tight">
            gutfit
          </NavLink>
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <NavItem to="/courses">Courses</NavItem>
            <NavItem to="/app">App</NavItem>
            <NavItem to="/coaching">Coaching</NavItem>
            <NavItem to="/about">About</NavItem>
            <NavItem to="/contact">Contact</NavItem>
          </div>
          <div className="hidden md:block">
             <NavLink to="/dashboard" className="bg-evergreen text-brand-white px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-md">
                My Workspace
             </NavLink>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-brand-black focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 text-center">
            <NavItem to="/courses">Courses</NavItem>
            <NavItem to="/app">App</NavItem>
            <NavItem to="/coaching">Coaching</NavItem>
            <NavItem to="/about">About</NavItem>
            <NavItem to="/contact">Contact</NavItem>
            <NavLink to="/dashboard" className="block bg-evergreen text-brand-white px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-md mt-4">
                My Workspace
             </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
