
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-brand-white animate-fadeIn">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-serif font-bold text-center">Our Story</h1>
          <div className="mt-8 prose prose-lg max-w-none text-gray-700">
            <p>
              Gutfit was born from a simple, yet profound realization: true health begins in the gut. For too long, conventional wellness has treated symptoms in isolation, ignoring the complex, interconnected system that governs our overall well-being. We saw a need for a holistic approach—one that combines cutting-edge science with the timeless wisdom of natural healing.
            </p>
            <figure className="my-8">
                <img src="https://storage.googleapis.com/aistudio-main-prd/3940e722-e852-4581-ad81-e234509355f3/image_32.jpeg" alt="The Gutfit Founders" className="rounded-lg shadow-lg"/>
                <figcaption className="text-center text-sm text-gray-500 mt-2">Gutfit Founders, Dijana and Dr. Wilches.</figcaption>
            </figure>
            <h2 className="font-serif font-bold">Our Mission</h2>
            <p>
              Our mission is to empower you with the knowledge, tools, and support to take control of your health. We believe in a world where everyone understands the power of their microbiome and has access to personalized, effective solutions. Through our courses, our app, and our dedicated coaching, we aim to guide you on a transformative journey towards a life of energy, balance, and vitality.
            </p>
            <p>
              We're more than just a brand; we're a community. Welcome to Gutfit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
