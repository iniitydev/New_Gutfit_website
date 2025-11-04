
import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { name: 'Workout Tracking', description: 'Log your workouts and monitor your progress.', icon: '🏋️' },
  { name: 'Custom Meal Plans', description: 'Get meal plans tailored to your gut health needs.', icon: '🥗' },
  { name: 'Gut Health Logs', description: 'Track symptoms and identify triggers easily.', icon: '📝' },
  { name: 'Community Support', description: 'Connect with others on the same journey.', icon: '💬' },
];

const AppPage: React.FC = () => {
  return (
    <div className="bg-brand-white animate-fadeIn">
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-serif font-bold">The Gutfit App</h1>
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Your personal wellness companion. All your progress, in one place.</p>
        <div className="mt-8 flex justify-center">
          <img src="https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_30.jpeg" alt="Gutfit App Interface" className="rounded-lg shadow-2xl mx-auto max-w-xs object-contain" />
        </div>
      </div>

      <div className="bg-beige py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center">Features Designed for You</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {features.map(feature => (
              <div key={feature.name} className="bg-brand-white p-8 rounded-lg shadow-md">
                <div className="text-4xl">{feature.icon}</div>
                <h3 className="mt-4 text-xl font-bold">{feature.name}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center">Find Your Plan</h2>
          <div className="mt-12 flex flex-col md:flex-row justify-center gap-8 max-w-4xl mx-auto">
            <div className="border border-gray-200 rounded-lg p-8 w-full text-center flex flex-col">
              <h3 className="text-2xl font-bold font-serif">Monthly</h3>
              <p className="mt-4 text-4xl font-bold">$29<span className="text-lg font-normal text-gray-500">/month</span></p>
              <ul className="mt-6 space-y-2 text-gray-600 text-left">
                <li>✓ Full access to all features</li>
                <li>✓ New content added monthly</li>
                <li>✓ Cancel anytime</li>
              </ul>
              <div className="flex-grow"></div>
              <Link to="/checkout/app-monthly" className="mt-8 bg-evergreen text-brand-white w-full py-3 rounded-full font-bold hover:bg-opacity-90 transition-colors">
                Subscribe Now
              </Link>
            </div>
            <div className="border-2 border-terracotta rounded-lg p-8 w-full text-center relative flex flex-col">
               <span className="absolute top-0 -translate-y-1/2 bg-terracotta text-brand-white text-sm font-bold px-3 py-1 rounded-full left-1/2 -translate-x-1/2">Most Popular</span>
              <h3 className="text-2xl font-bold font-serif">Yearly</h3>
              <p className="mt-4 text-4xl font-bold">$299<span className="text-lg font-normal text-gray-500">/year</span></p>
               <ul className="mt-6 space-y-2 text-gray-600 text-left">
                <li>✓ Full access to all features</li>
                <li>✓ Save over 15%</li>
                <li>✓ Priority support</li>
              </ul>
              <div className="flex-grow"></div>
              <Link to="/checkout/app-yearly" className="mt-8 bg-terracotta text-brand-white w-full py-3 rounded-full font-bold hover:bg-opacity-90 transition-colors">
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppPage;
