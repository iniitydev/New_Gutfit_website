
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import CoursesPage from './components/pages/CoursesPage';
import AppPage from './components/pages/AppPage';
import CoachingPage from './components/pages/CoachingPage';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import DashboardPage from './components/pages/DashboardPage';
import CheckoutPage from './components/pages/CheckoutPage';
import BookingPage from './components/pages/BookingPage';
import OnboardingPage from './components/pages/OnboardingPage';
import NotFoundPage from './components/pages/NotFoundPage';

function App() {
  const location = useLocation();
  const isOnboarding = location.pathname === '/onboarding';

  return (
    <div className="bg-beige text-brand-black font-sans min-h-screen flex flex-col">
      {!isOnboarding && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/app" element={<AppPage />} />
          <Route path="/coaching" element={<CoachingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/checkout/:product" element={<CheckoutPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {!isOnboarding && <Footer />}
    </div>
  );
}

export default App;
