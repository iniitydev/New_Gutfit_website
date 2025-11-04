
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const goals = [
    { id: 'gut-health', label: 'Improve Gut Health', icon: '🌱' },
    { id: 'weight-management', label: 'Weight Management', icon: '⚖️' },
    { id: 'energy', label: 'Increase Energy', icon: '⚡️' },
    { id: 'stress-reduction', label: 'Reduce Stress', icon: '🧘' },
];

const OnboardingPage: React.FC = () => {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [goal, setGoal] = useState('');
    const navigate = useNavigate();

    const handleNext = () => {
        if (step === 1 && name.trim()) {
            setStep(2);
        } else if (step === 2 && goal) {
            // Save to localStorage and navigate
            localStorage.setItem('gutfit-onboarding-complete', 'true');
            localStorage.setItem('gutfit-user-name', name);
            localStorage.setItem('gutfit-user-goal', goal);
            navigate('/dashboard');
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="text-center">
                        <h1 className="text-4xl font-serif font-bold">Welcome to Gutfit</h1>
                        <p className="mt-2 text-gray-600">Let's get started. What should we call you?</p>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            className="mt-6 w-full max-w-sm text-center text-lg px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-evergreen"
                        />
                    </div>
                );
            case 2:
                return (
                    <div className="text-center">
                        <h1 className="text-4xl font-serif font-bold">Nice to meet you, {name}!</h1>
                        <p className="mt-2 text-gray-600">What's your primary wellness goal?</p>
                        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                            {goals.map(g => (
                                <button
                                    key={g.id}
                                    onClick={() => setGoal(g.id)}
                                    className={`p-6 border rounded-lg text-left transition-all duration-200 ${goal === g.id ? 'bg-evergreen text-white border-evergreen shadow-lg scale-105' : 'bg-brand-white hover:border-evergreen'}`}
                                >
                                    <span className="text-2xl">{g.icon}</span>
                                    <p className="mt-2 font-bold">{g.label}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-beige p-6 animate-fadeIn">
            <div className="w-full max-w-3xl">
                {renderStep()}
                <div className="mt-8 text-center">
                    <button
                        onClick={handleNext}
                        disabled={(step === 1 && !name.trim()) || (step === 2 && !goal)}
                        className="bg-evergreen text-brand-white px-12 py-3 rounded-full font-bold text-lg hover:bg-opacity-90 disabled:bg-gray-400 transition-all duration-300"
                    >
                        {step === 1 ? 'Next' : 'Go to My Workspace'} &rarr;
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OnboardingPage;
