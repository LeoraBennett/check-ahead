import React, { useState, useEffect } from 'react';
import { GroupOrder, RestaurantSettings, MenuItem, OrderItem } from '../types';
import { menuItems } from '../data/menuItems';
import { Receipt, Users, Plus, Minus, X } from 'lucide-react';
import SeatSelector from './SeatSelector';
import MenuItemCard from './MenuItemCard';

interface OrderingInterfaceProps {
  order: GroupOrder;
  settings: RestaurantSettings;
  onUpdateOrder: (order: GroupOrder) => void;
  onCloseOrder: () => void;
}

const OrderingInterface: React.FC<OrderingInterfaceProps> = ({
  order,
  settings,
  onUpdateOrder,
  onCloseOrder
}) => {
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showSharedItemModal, setShowSharedItemModal] = useState(false);
  const [pendingSharedItem, setPendingSharedItem] = useState<{ item: MenuItem; quantity: number } | null>(null);

  const categories = ['all', 'appetizer', 'main', 'dessert', 'drink', 'wine'];
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addItemToSeat = (menuItem: MenuItem, quantity: number = 1, isShared: boolean = false, sharedWith: string[] = []) => {
    if (!selectedSeat && !isShared) return;

    const newOrderItem: OrderItem = {
      id: `item-${Date.now()}`,
      menuItem,
      quantity,
      seatId: selectedSeat || '',
      isShared,
      sharedWith,
      notes: ''
    };

    const updatedSeats = order.seats.map(seat => {
      if (isShared && sharedWith.includes(seat.id)) {
        return {
          ...seat,
          items: [...seat.items, newOrderItem]
        };
      } else if (seat.id === selectedSeat && !isShared) {
        return {
          ...seat,
          items: [...seat.items, newOrderItem]
        };
      }
      return seat;
    });

    const updatedOrder = {
      ...order,
      seats: updatedSeats
    };

    onUpdateOrder(updatedOrder);
  };

  const removeItemFromSeat = (seatId: string, itemId: string) => {
    const updatedSeats = order.seats.map(seat => {
      if (seat.id === seatId) {
        return {
          ...seat,
          items: seat.items.filter(item => item.id !== itemId)
        };
      }
      return seat;
    });

    const updatedOrder = {
      ...order,
      seats: updatedSeats
    };

    onUpdateOrder(updatedOrder);
  };

  const updateItemQuantity = (seatId: string, itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItemFromSeat(seatId, itemId);
      return;
    }

    const updatedSeats = order.seats.map(seat => {
      if (seat.id === seatId) {
        return {
          ...seat,
          items: seat.items.map(item => 
            item.id === itemId 
              ? { ...item, quantity: newQuantity }
              : item
          )
        };
      }
      return seat;
    });

    const updatedOrder = {
      ...order,
      seats: updatedSeats
    };

    onUpdateOrder(updatedOrder);
  };

  const handleAddSharedItem = (menuItem: MenuItem, quantity: number) => {
    setPendingSharedItem({ item: menuItem, quantity });
    setShowSharedItemModal(true);
  };

  const confirmSharedItem = (selectedSeats: string[]) => {
    if (pendingSharedItem && selectedSeats.length > 0) {
      addItemToSeat(pendingSharedItem.item, pendingSharedItem.quantity, true, selectedSeats);
      setShowSharedItemModal(false);
      setPendingSharedItem(null);
    }
  };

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Panel - Seats and Current Orders */}
      <div className="lg:col-span-1 space-y-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Table {order.tableNumber}</h2>
            <button
              onClick={onCloseOrder}
              className="btn-primary flex items-center space-x-2"
            >
              <Receipt className="h-4 w-4" />
              <span>Close Order</span>
            </button>
          </div>

          <div className="space-y-4">
            {updatedSeats.map(seat => (
              <div
                key={seat.id}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  selectedSeat === seat.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
                onClick={() => setSelectedSeat(seat.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">Seat {seat.number}</h3>
                  <span className="text-sm font-medium text-gray-600">
                    ${seat.total.toFixed(2)}
                  </span>
                </div>

                <div className="space-y-2">
                  {seat.items.map(item => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600">{item.quantity}x</span>
                        <span className="font-medium">{item.menuItem.name}</span>
                        {item.isShared && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            Shared
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600">
                          ${(item.menuItem.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateItemQuantity(seat.id, item.id, item.quantity - 1);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {seat.items.length === 0 && (
                  <p className="text-sm text-gray-500 italic">No items yet</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center text-lg font-semibold">
              <span>Total Order:</span>
              <span>${totalOrderAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Menu */}
      <div className="lg:col-span-2">
        <div className="card">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Menu</h2>
            
            {/* Category Filter */}
            <div className="flex space-x-2 mb-6">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>

            {/* Selected Seat Indicator */}
            {selectedSeat && (
              <div className="mb-4 p-3 bg-primary-50 border border-primary-200 rounded-lg">
                <p className="text-sm text-primary-800">
                  Adding items to <span className="font-semibold">Seat {order.seats.find(s => s.id === selectedSeat)?.number}</span>
                </p>
              </div>
            )}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map(item => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAddToSeat={() => selectedSeat && addItemToSeat(item, 1)}
                onAddShared={() => handleAddSharedItem(item, 1)}
                canAddToSeat={!!selectedSeat}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Shared Item Modal */}
      {showSharedItemModal && pendingSharedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Split Item Between Seats</h3>
            <p className="text-gray-600 mb-4">
              Select which seats should share "{pendingSharedItem.item.name}"
            </p>
            
            <SeatSelector
              seats={order.seats}
              onConfirm={confirmSharedItem}
              onCancel={() => {
                setShowSharedItemModal(false);
                setPendingSharedItem(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderingInterface; 