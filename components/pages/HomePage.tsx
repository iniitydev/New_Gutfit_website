
import React from 'react';
import { Link } from 'react-router-dom';
import type { Testimonial, Coach } from '../../types';

const offerings = [
  {
    title: 'Guided Courses',
    description: 'Structured programs to reset your gut and build sustainable habits.',
    link: '/courses',
    imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_15.jpeg'
  },
  {
    title: 'Fitness App',
    description: 'Track workouts, meals, and gut health with our integrated mobile app.',
    link: '/app',
    imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_20.jpeg'
  },
  {
    title: '1-on-1 Coaching',
    description: 'Personalized guidance from our expert coaches to meet your unique goals.',
    link: '/coaching',
    imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_2.jpeg'
  }
];

const testimonials: Testimonial[] = [
  { id: 1, name: 'Jessica M.', quote: 'Gutfit completely changed my relationship with food and my body. I have more energy than ever!', imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_33.jpeg' },
  { id: 2, name: 'David L.', quote: 'The 1-on-1 coaching was a game-changer. The personalized advice was exactly what I needed.', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop' },
];

const coaches: Coach[] = [
    { id: 1, name: 'Coach Dijana', specialty: 'Holistic Nutrition', bio: '...', imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_11.jpeg' },
    { id: 2, name: 'Dr. Wilches', specialty: 'Gut-Mind Axis', bio: '...', imageUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_32_2.jpeg' },
];

const HomePage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-[90vh] text-brand-black flex items-center" style={{ backgroundImage: "url('https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_18.jpeg')" }}>
        <div className="absolute inset-0 bg-beige/60"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-xl text-left">
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">Movement. Nutrition. Balance.</h1>
            <p className="mt-4 text-lg md:text-xl">A holistic approach to wellness, personalized for you. Explore our programs and start your journey to a healthier, more vibrant life.</p>
            <div className="mt-8 flex items-center space-x-4">
              <Link to="/onboarding" className="bg-evergreen text-brand-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg">
                Get Started
              </Link>
              <Link to="/courses" className="font-bold text-evergreen hover:underline">
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Overview */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold">Your Path to Wellness</h2>
          <p className="mt-2 text-gray-600">We offer multiple ways to begin your journey.</p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {offerings.map((offer) => (
              <Link to={offer.link} key={offer.title} className="group block bg-brand-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <img src={offer.imageUrl} alt={offer.title} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-serif font-bold">{offer.title}</h3>
                  <p className="mt-2 text-gray-600">{offer.description}</p>
                  <span className="mt-4 inline-block text-evergreen font-bold group-hover:underline">Learn More &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold">What Our Community Says</h2>
          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="text-center">
                <img src={testimonial.imageUrl} alt={testimonial.name} className="w-24 h-24 rounded-full mx-auto shadow-md object-cover" />
                <p className="mt-6 text-lg italic text-gray-700">"{testimonial.quote}"</p>
                <h4 className="mt-4 font-bold text-evergreen">- {testimonial.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* About Coaches */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold">Meet Your Guides</h2>
           <p className="mt-2 text-gray-600">Expertise and compassion to support you.</p>
          <div className="mt-12 flex flex-col md:flex-row justify-center items-center gap-12">
            {coaches.map(coach => (
              <div key={coach.id} className="text-center">
                <img src={coach.imageUrl} alt={coach.name} className="w-48 h-48 rounded-full object-cover mx-auto shadow-xl border-4 border-brand-white"/>
                <h3 className="mt-4 text-2xl font-serif font-bold">{coach.name}</h3>
                <p className="text-evergreen font-medium">{coach.specialty}</p>
              </div>
            ))}
          </div>
           <Link to="/coaching" className="mt-12 inline-block bg-evergreen text-brand-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg">Book a Consultation</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
