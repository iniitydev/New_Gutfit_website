
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import GeminiAssistant from '../GeminiAssistant';

const WorkspaceCard: React.FC<{ title: string; description: string; link: string, icon: string }> = ({ title, description, link, icon }) => (
    <Link to={link} className="bg-brand-white p-6 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start space-x-4">
        <div className="text-3xl mt-1">{icon}</div>
        <div>
            <h3 className="text-xl font-bold font-serif">{title}</h3>
            <p className="text-gray-600 mt-1">{description}</p>
        </div>
    </Link>
);


const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('friend');

    useEffect(() => {
        const onboardingComplete = localStorage.getItem('gutfit-onboarding-complete');
        if (onboardingComplete !== 'true') {
            navigate('/onboarding');
        } else {
            const name = localStorage.getItem('gutfit-user-name');
            if (name) {
                setUserName(name);
            }
        }
    }, [navigate]);

    return (
        <div className="container mx-auto px-6 py-8 animate-fadeIn">
            <h1 className="text-4xl font-serif font-bold">Welcome back, {userName}.</h1>
            <p className="text-gray-600 mt-1">This is your wellness workspace. Your AI Coach is here to help.</p>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: AI Assistant */}
                <div className="lg:col-span-2">
                    <GeminiAssistant />
                </div>

                {/* Right Column: User Hub */}
                <div className="space-y-8">
                    <WorkspaceCard 
                        title="My Courses"
                        description="Access your enrolled programs and track your progress."
                        link="/courses"
                        icon="🎓"
                    />
                     <WorkspaceCard 
                        title="My App"
                        description="View your fitness and nutrition logs from the app."
                        link="/app"
                        icon="📱"
                    />
                     <WorkspaceCard 
                        title="My Coaching"
                        description="Schedule sessions and communicate with your coach."
                        link="/coaching"
                        icon="💬"
                    />
                    <div className="bg-brand-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold font-serif">Quick Actions</h3>
                        <div className="mt-4 flex flex-col space-y-3">
                           <button className="w-full text-left p-3 bg-beige hover:bg-evergreen/10 rounded-lg transition-colors">Log Meal</button>
                           <button className="w-full text-left p-3 bg-beige hover:bg-evergreen/10 rounded-lg transition-colors">Log Workout</button>
                           <button className="w-full text-left p-3 bg-beige hover:bg-evergreen/10 rounded-lg transition-colors">Log Mood</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
