import React, { useState } from 'react';
import { GroupOrder, RestaurantSettings } from './types';

const defaultSettings: RestaurantSettings = {
  taxRate: 0.085, // 8.5%
  serviceCharge: 0.18, // 18%
  currency: 'USD'
};

function App() {
  const [currentView, setCurrentView] = useState<'setup' | 'ordering' | 'summary'>('setup');

  const handleStartDemo = () => {
    setCurrentView('ordering');
  };

  const handleBackToSetup = () => {
    setCurrentView('setup');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Check Ahead</h1>
          <p className="text-sm text-gray-600">One table. One order. Pre-split from the start.</p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'setup' && (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Check Ahead</h2>
            <p className="text-lg text-gray-600 mb-6">
              Your smart bill splitting solution is ready!
            </p>
            
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Demo</h3>
                <p className="text-gray-600 mb-4">
                  This is a simplified version of Check Ahead. The full app includes:
                </p>
                <ul className="text-left text-gray-600 space-y-2 mb-6">
                  <li>• Table setup with seat management</li>
                  <li>• Menu ordering with seat assignment</li>
                  <li>• Shared item splitting</li>
                  <li>• Automatic bill calculation</li>
                  <li>• Individual and combined payment options</li>
                </ul>
                
                <button 
                  onClick={handleStartDemo}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Start Demo Order
                </button>
              </div>
            </div>
          </div>
        )}

        {currentView === 'ordering' && (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Demo Ordering Interface</h2>
            <p className="text-lg text-gray-600 mb-6">
              This would show the full ordering interface with:
            </p>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Panel - Seats */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Table Seats</h3>
                  <div className="space-y-3">
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Seat 1</span>
                        <span className="text-gray-600">$0.00</span>
                      </div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Seat 2</span>
                        <span className="text-gray-600">$0.00</span>
                      </div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Seat 3</span>
                        <span className="text-gray-600">$0.00</span>
                      </div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Seat 4</span>
                        <span className="text-gray-600">$0.00</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Panel - Menu */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Menu Items</h3>
                  <div className="space-y-3">
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">Grilled Salmon</span>
                          <p className="text-sm text-gray-600">Atlantic salmon with seasonal vegetables</p>
                        </div>
                        <span className="text-primary-600 font-bold">$32.00</span>
                      </div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">Beef Tenderloin</span>
                          <p className="text-sm text-gray-600">8oz tenderloin with garlic mashed potatoes</p>
                        </div>
                        <span className="text-primary-600 font-bold">$38.00</span>
                      </div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">House Red Wine</span>
                          <p className="text-sm text-gray-600">Bottle of house red wine</p>
                        </div>
                        <span className="text-primary-600 font-bold">$45.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <button 
                  onClick={handleBackToSetup}
                  className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 mr-4"
                >
                  Back to Setup
                </button>
                <button 
                  onClick={() => setCurrentView('summary')}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Close Order & See Bills
                </button>
              </div>
            </div>
          </div>
        )}

        {currentView === 'summary' && (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bill Summary</h2>
            <p className="text-lg text-gray-600 mb-6">
              Individual bills with pre-calculated totals
            </p>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Seat 1</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span>Grilled Salmon</span>
                      <span>$32.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (8.5%)</span>
                      <span>$2.72</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service (18%)</span>
                      <span>$5.76</span>
                    </div>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary-600">$40.48</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Seat 2</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span>Beef Tenderloin</span>
                      <span>$38.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (8.5%)</span>
                      <span>$3.23</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service (18%)</span>
                      <span>$6.84</span>
                    </div>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary-600">$48.07</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <button 
                  onClick={handleBackToSetup}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Start New Order
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App; 