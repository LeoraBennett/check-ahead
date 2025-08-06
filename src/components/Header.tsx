import React from 'react';
import { UtensilsCrossed, Users } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <UtensilsCrossed className="h-8 w-8 text-primary-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Check Ahead</h1>
                <p className="text-sm text-gray-600">One table. One order. Pre-split from the start.</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">Staff Portal</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 