
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const productDetails: { [key: string]: { name: string, price: string } } = {
  'course-1': { name: 'The 10-Day Gut Reset', price: '$199.00' },
  'course-2': { name: 'Advanced Immunity Code', price: '$249.00' },
  'app-monthly': { name: 'Gutfit App (Monthly)', price: '$29.00' },
  'app-yearly': { name: 'Gutfit App (Yearly)', price: '$299.00' },
};

const CheckoutPage: React.FC = () => {
  const { product } = useParams<{ product: string }>();
  const navigate = useNavigate();
  const details = product ? productDetails[product] : { name: 'Selected Item', price: '$0.00' };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock payment success
    alert('Payment successful! Redirecting to your dashboard.');
    navigate('/dashboard');
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-brand-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-serif font-bold border-b pb-4">Order Summary</h2>
          <div className="flex justify-between items-center mt-6">
            <span className="text-gray-600">{details.name}</span>
            <span className="font-bold">{details.price}</span>
          </div>
          <div className="flex justify-between items-center mt-4 pt-4 border-t font-bold text-lg">
            <span>Total</span>
            <span>{details.price}</span>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold">Complete Your Purchase</h1>
          <form onSubmit={handlePayment} className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium">Card Information</label>
              <div className="mt-1 p-3 border rounded-md bg-gray-200">Mock Card Input</div>
            </div>
            <div>
              <label className="block text-sm font-medium">Name on Card</label>
              <input type="text" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="John Doe"/>
            </div>
             <div>
              <label className="block text-sm font-medium">Billing Address</label>
              <input type="text" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="123 Wellness St"/>
            </div>
            <button type="submit" className="w-full bg-evergreen text-brand-white py-3 rounded-full font-bold text-lg hover:bg-opacity-90">
              Pay {details.price}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
