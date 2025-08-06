import React, { useState } from 'react';
import { Seat } from '../types';

interface SeatSelectorProps {
  seats: Seat[];
  onConfirm: (selectedSeats: string[]) => void;
  onCancel: () => void;
}

const SeatSelector: React.FC<SeatSelectorProps> = ({ seats, onConfirm, onCancel }) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const toggleSeat = (seatId: string) => {
    setSelectedSeats(prev => 
      prev.includes(seatId)
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleConfirm = () => {
    if (selectedSeats.length > 0) {
      onConfirm(selectedSeats);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {seats.map(seat => (
          <button
            key={seat.id}
            onClick={() => toggleSeat(seat.id)}
            className={`p-3 rounded-lg border-2 transition-colors ${
              selectedSeats.includes(seat.id)
                ? 'border-primary-500 bg-primary-50 text-primary-900'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="text-center">
              <div className="text-lg font-semibold">Seat {seat.number}</div>
              <div className="text-sm text-gray-500">
                ${seat.total.toFixed(2)}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          onClick={onCancel}
          className="flex-1 btn-secondary"
        >
          Cancel
        </button>
        <button
          onClick={handleConfirm}
          disabled={selectedSeats.length === 0}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedSeats.length === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-primary-600 hover:bg-primary-700 text-white'
          }`}
        >
          Split Between {selectedSeats.length} Seat{selectedSeats.length !== 1 ? 's' : ''}
        </button>
      </div>
    </div>
  );
};

export default SeatSelector; 