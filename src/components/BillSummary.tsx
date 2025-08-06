import React, { useState } from 'react';
import { GroupOrder, RestaurantSettings } from '../types';
import { Receipt, CreditCard, QrCode, Printer, ArrowLeft } from 'lucide-react';

interface BillSummaryProps {
  order: GroupOrder;
  settings: RestaurantSettings;
  onReset: () => void;
}

const BillSummary: React.FC<BillSummaryProps> = ({ order, settings, onReset }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'individual' | 'combined'>('individual');

  const calculateSeatTotals = () => {
    return order.seats.map(seat => {
      const subtotal = seat.items.reduce((sum, item) => {
        const itemTotal = item.menuItem.price * item.quantity;
        return sum + itemTotal;
      }, 0);

      const tax = subtotal * settings.taxRate;
      const serviceCharge = subtotal * settings.serviceCharge;
      const total = subtotal + tax + serviceCharge;

      return {
        ...seat,
        subtotal,
        tax,
        serviceCharge,
        total
      };
    });
  };

  const updatedSeats = calculateSeatTotals();
  const totalOrderAmount = updatedSeats.reduce((sum, seat) => sum + seat.total, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: settings.currency
    }).format(amount);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Bill Summary</h2>
        <p className="text-lg text-gray-600">
          Table {order.tableNumber} • {updatedSeats.length} {updatedSeats.length === 1 ? 'seat' : 'seats'}
        </p>
      </div>

      {/* Payment Method Selection */}
      <div className="card mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
        <div className="flex space-x-4">
          <button
            onClick={() => setSelectedPaymentMethod('individual')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-colors ${
              selectedPaymentMethod === 'individual'
                ? 'border-primary-500 bg-primary-50 text-primary-900'
                : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
            }`}
          >
            <CreditCard className="h-5 w-5" />
            <span>Individual Bills</span>
          </button>
          <button
            onClick={() => setSelectedPaymentMethod('combined')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-colors ${
              selectedPaymentMethod === 'combined'
                ? 'border-primary-500 bg-primary-50 text-primary-900'
                : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
            }`}
          >
            <Receipt className="h-5 w-5" />
            <span>Combined Payment</span>
          </button>
        </div>
      </div>

      {selectedPaymentMethod === 'individual' ? (
        /* Individual Bills */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {updatedSeats.map(seat => (
            <div key={seat.id} className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Seat {seat.number}</h3>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">
                    {formatCurrency(seat.total)}
                  </div>
                  <div className="text-sm text-gray-500">Total</div>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2 mb-4">
                {seat.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">{item.quantity}x</span>
                      <span className="font-medium">{item.menuItem.name}</span>
                      {item.isShared && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          Shared
                        </span>
                      )}
                    </div>
                    <span className="text-gray-600">
                      {formatCurrency(item.menuItem.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bill Breakdown */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(seat.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax ({(settings.taxRate * 100).toFixed(1)}%):</span>
                  <span>{formatCurrency(seat.tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Service ({(settings.serviceCharge * 100).toFixed(1)}%):</span>
                  <span>{formatCurrency(seat.serviceCharge)}</span>
                </div>
                <div className="flex justify-between font-semibold border-t border-gray-200 pt-2">
                  <span>Total:</span>
                  <span>{formatCurrency(seat.total)}</span>
                </div>
              </div>

              {/* Payment Actions */}
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 btn-primary flex items-center justify-center space-x-2">
                  <QrCode className="h-4 w-4" />
                  <span>Pay Online</span>
                </button>
                <button className="btn-secondary">
                  <Printer className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Combined Payment */
        <div className="card">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Combined Bill</h3>
            <div className="text-4xl font-bold text-primary-600">
              {formatCurrency(totalOrderAmount)}
            </div>
          </div>

          {/* All Items Summary */}
          <div className="space-y-4 mb-6">
            {updatedSeats.map(seat => (
              <div key={seat.id} className="border-b border-gray-200 pb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Seat {seat.number}</h4>
                <div className="space-y-1">
                  {seat.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.quantity}x {item.menuItem.name}</span>
                      <span>{formatCurrency(item.menuItem.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="text-right mt-2">
                  <span className="font-semibold">{formatCurrency(seat.total)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Combined Payment Actions */}
          <div className="flex space-x-4">
            <button className="flex-1 btn-primary flex items-center justify-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Pay Combined Bill</span>
            </button>
            <button className="btn-secondary">
              <Printer className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="btn-secondary flex items-center space-x-2 mx-auto"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Start New Order</span>
        </button>
      </div>
    </div>
  );
};

export default BillSummary; 