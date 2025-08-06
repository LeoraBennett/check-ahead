import React, { useState } from 'react';
import { GroupOrder, RestaurantSettings } from './types';
import Header from './components/Header';
import TableSetup from './components/TableSetup';
import OrderingInterface from './components/OrderingInterface';
import BillSummary from './components/BillSummary';

const defaultSettings: RestaurantSettings = {
  taxRate: 0.085, // 8.5%
  serviceCharge: 0.18, // 18%
  currency: 'USD'
};

function App() {
  const [currentOrder, setCurrentOrder] = useState<GroupOrder | null>(null);
  const [settings] = useState<RestaurantSettings>(defaultSettings);
  const [currentView, setCurrentView] = useState<'setup' | 'ordering' | 'summary'>('setup');

  const createNewOrder = (tableNumber: number, numberOfSeats: number) => {
    const seats = Array.from({ length: numberOfSeats }, (_, index) => ({
      id: `seat-${index + 1}`,
      number: index + 1,
      items: [],
      subtotal: 0,
      tax: 0,
      tip: 0,
      total: 0
    }));

    const newOrder: GroupOrder = {
      id: `order-${Date.now()}`,
      tableNumber,
      seats,
      status: 'active',
      createdAt: new Date(),
      taxRate: settings.taxRate,
      serviceCharge: settings.serviceCharge,
      totalAmount: 0
    };

    setCurrentOrder(newOrder);
    setCurrentView('ordering');
  };

  const updateOrder = (updatedOrder: GroupOrder) => {
    setCurrentOrder(updatedOrder);
  };

  const closeOrder = () => {
    if (currentOrder) {
      setCurrentOrder({ ...currentOrder, status: 'closed' });
      setCurrentView('summary');
    }
  };

  const resetOrder = () => {
    setCurrentOrder(null);
    setCurrentView('setup');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'setup' && (
          <TableSetup onCreateOrder={createNewOrder} />
        )}
        
        {currentView === 'ordering' && currentOrder && (
          <OrderingInterface 
            order={currentOrder}
            settings={settings}
            onUpdateOrder={updateOrder}
            onCloseOrder={closeOrder}
          />
        )}
        
        {currentView === 'summary' && currentOrder && (
          <BillSummary 
            order={currentOrder}
            settings={settings}
            onReset={resetOrder}
          />
        )}
      </main>
    </div>
  );
}

export default App; 