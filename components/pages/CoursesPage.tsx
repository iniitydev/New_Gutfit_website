
import React from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '../../types';

const courses: Course[] = [
  { id: 1, title: 'The 10-Day Gut Reset', description: 'A foundational course to reset your microbiome with a simple, powerful protocol.', thumbnailUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_14.jpeg', price: 199 },
  { id: 2, title: 'Advanced Immunity Code', description: 'Build on the reset with advanced techniques to optimize your immune system.', thumbnailUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_28.jpeg', price: 249 },
  { id: 3, title: 'Mindful Movement', description: 'Learn exercises and practices that support gut health and reduce stress.', thumbnailUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_21_2.jpeg', price: 149 },
  { id: 4, title: 'Nutrition for Life', description: 'Master the principles of a gut-friendly diet for long-term wellness.', thumbnailUrl: 'https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_17.jpeg', price: 299 },
];

const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
  <div className="bg-brand-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
    <img src={course.thumbnailUrl} alt={course.title} className="w-full h-56 object-cover" />
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-2xl font-serif font-bold">{course.title}</h3>
      <p className="mt-2 text-gray-600 flex-grow">{course.description}</p>
      <div className="mt-6 flex justify-between items-center">
        <span className="text-2xl font-bold text-evergreen">${course.price}</span>
        <Link to={`/checkout/course-${course.id}`} className="bg-evergreen text-brand-white px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition-colors">
          Enroll Now
        </Link>
      </div>
    </div>
  </div>
);

const CoursesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 animate-fadeIn">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif font-bold">Our Courses</h1>
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Transform your health with our expert-led programs, designed to deliver lasting results.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
