export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'appetizer' | 'main' | 'dessert' | 'drink' | 'wine';
  description?: string;
}

export interface Seat {
  id: string;
  number: number;
  nickname?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
}

export interface OrderItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  seatId: string;
  isShared: boolean;
  sharedWith: string[]; // seat IDs
  notes?: string;
}

export interface GroupOrder {
  id: string;
  tableNumber: number;
  seats: Seat[];
  status: 'active' | 'closed' | 'paid';
  createdAt: Date;
  taxRate: number;
  serviceCharge: number;
  totalAmount: number;
}

export interface RestaurantSettings {
  taxRate: number;
  serviceCharge: number;
  currency: string;
} 