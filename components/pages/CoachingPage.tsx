
import React from 'react';
import { Link } from 'react-router-dom';
import type { Coach } from '../../types';

const coaches: Coach[] = [
  { 
    id: 1, 
    name: 'Coach Dijana', 
    specialty: 'Holistic Nutrition & Lifestyle Integration', 
    bio: 'Dijana specializes in helping clients build sustainable habits that align with their body’s unique needs. Her approach combines evidence-based nutrition with mindful practices to foster long-term gut health and vitality.', 
    imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_2.jpeg'
  },
  { 
    id: 2, 
    name: 'Dr. Wilches', 
    specialty: 'Functional Medicine & The Gut-Mind Axis', 
    bio: 'As a functional medicine practitioner, Dr. Wilches focuses on the intricate connection between the gut and brain. He uses advanced diagnostics and personalized protocols to address the root causes of chronic health issues.', 
    imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_32_2.jpeg'
  },
];

const CoachProfile: React.FC<{ coach: Coach }> = ({ coach }) => (
  <div className="bg-brand-white rounded-lg shadow-xl overflow-hidden flex flex-col md:flex-row items-center md:items-start text-center md:text-left">
    <img src={coach.imageUrl} alt={coach.name} className="w-full md:w-1/3 h-80 md:h-auto object-cover" />
    <div className="p-8">
      <h2 className="text-3xl font-serif font-bold">{coach.name}</h2>
      <p className="mt-1 text-evergreen font-semibold">{coach.specialty}</p>
      <p className="mt-4 text-gray-600">{coach.bio}</p>
      <div className="mt-6">
        <Link to="/booking" className="bg-evergreen text-brand-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-colors shadow-md">
          Book a Consultation
        </Link>
      </div>
    </div>
  </div>
);

const CoachingPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 animate-fadeIn">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif font-bold">1-on-1 Coaching</h1>
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Get personalized, expert guidance to accelerate your journey to optimal health. We're here to support you every step of the way.</p>
      </div>
      <div className="space-y-12">
        {coaches.map(coach => (
          <CoachProfile key={coach.id} coach={coach} />
        ))}
      </div>
    </div>
  );
};

export default CoachingPage;
