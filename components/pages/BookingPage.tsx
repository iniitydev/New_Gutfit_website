
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

const BookingPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('2024-09-25');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      alert(`Booking confirmed for ${selectedDate} at ${selectedTime}! Redirecting to dashboard.`);
      navigate('/dashboard');
    } else {
      alert('Please select a date and time.');
    }
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-3xl mx-auto bg-brand-white p-8 rounded-lg shadow-xl">
        <h1 className="text-4xl font-serif font-bold text-center">Book Your Consultation</h1>
        <p className="text-gray-600 text-center mt-2">Select a date and time that works for you.</p>
        
        <div className="mt-8">
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Select Date</label>
            <input 
                type="date" 
                id="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            />
        </div>

        <div className="mt-8">
          <h3 className="font-bold">Available Times for {selectedDate}</h3>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
            {timeSlots.map(time => (
              <button 
                key={time} 
                onClick={() => setSelectedTime(time)}
                className={`p-4 border rounded-md text-center transition-colors ${selectedTime === time ? 'bg-evergreen text-white border-evergreen' : 'hover:border-evergreen'}`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-10 text-center">
            <button
                onClick={handleBooking}
                disabled={!selectedTime}
                className="bg-evergreen text-brand-white px-10 py-3 rounded-full font-bold text-lg hover:bg-opacity-90 disabled:bg-gray-400"
            >
                Confirm Booking
            </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
