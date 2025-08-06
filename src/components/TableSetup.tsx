import React, { useState } from 'react';
import { Table, Users, ArrowRight } from 'lucide-react';

interface TableSetupProps {
  onCreateOrder: (tableNumber: number, numberOfSeats: number) => void;
}

const TableSetup: React.FC<TableSetupProps> = ({ onCreateOrder }) => {
  const [tableNumber, setTableNumber] = useState<number>(1);
  const [numberOfSeats, setNumberOfSeats] = useState<number>(4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateOrder(tableNumber, numberOfSeats);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Start a New Group Order</h2>
        <p className="text-lg text-gray-600">
          Set up your table and we'll handle the bill splitting automatically
        </p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="tableNumber" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                <Table className="h-5 w-5 text-primary-600" />
                <span>Table Number</span>
              </div>
            </label>
            <input
              type="number"
              id="tableNumber"
              min="1"
              value={tableNumber}
              onChange={(e) => setTableNumber(parseInt(e.target.value) || 1)}
              className="input-field"
              required
            />
          </div>

          <div>
            <label htmlFor="numberOfSeats" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary-600" />
                <span>Number of Seats</span>
              </div>
            </label>
            <select
              id="numberOfSeats"
              value={numberOfSeats}
              onChange={(e) => setNumberOfSeats(parseInt(e.target.value))}
              className="input-field"
              required
            >
              {[2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'seat' : 'seats'}</option>
              ))}
            </select>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-2">How it works:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Each seat gets a unique number for easy identification</li>
              <li>• Orders are tracked per seat as items are added</li>
              <li>• Shared items can be split between multiple seats</li>
              <li>• Tax and service charges are calculated automatically</li>
            </ul>
          </div>

          <button
            type="submit"
            className="w-full btn-primary flex items-center justify-center space-x-2"
          >
            <span>Start Order</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default TableSetup; 