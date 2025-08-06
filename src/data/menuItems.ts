import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: 'app-1',
    name: 'Bruschetta',
    price: 12.00,
    category: 'appetizer',
    description: 'Toasted bread with tomatoes, basil, and mozzarella'
  },
  {
    id: 'app-2',
    name: 'Calamari',
    price: 16.00,
    category: 'appetizer',
    description: 'Crispy fried squid with marinara sauce'
  },
  {
    id: 'app-3',
    name: 'Spinach Artichoke Dip',
    price: 14.00,
    category: 'appetizer',
    description: 'Creamy dip served with tortilla chips'
  },

  // Main Courses
  {
    id: 'main-1',
    name: 'Grilled Salmon',
    price: 32.00,
    category: 'main',
    description: 'Atlantic salmon with seasonal vegetables'
  },
  {
    id: 'main-2',
    name: 'Beef Tenderloin',
    price: 38.00,
    category: 'main',
    description: '8oz tenderloin with garlic mashed potatoes'
  },
  {
    id: 'main-3',
    name: 'Chicken Marsala',
    price: 28.00,
    category: 'main',
    description: 'Pan-seared chicken in marsala wine sauce'
  },
  {
    id: 'main-4',
    name: 'Vegetarian Pasta',
    price: 24.00,
    category: 'main',
    description: 'Fettuccine with seasonal vegetables and cream sauce'
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Tiramisu',
    price: 12.00,
    category: 'dessert',
    description: 'Classic Italian dessert with coffee and mascarpone'
  },
  {
    id: 'dessert-2',
    name: 'Chocolate Lava Cake',
    price: 14.00,
    category: 'dessert',
    description: 'Warm chocolate cake with vanilla ice cream'
  },

  // Drinks
  {
    id: 'drink-1',
    name: 'Coca Cola',
    price: 4.00,
    category: 'drink',
    description: 'Classic soft drink'
  },
  {
    id: 'drink-2',
    name: 'Sparkling Water',
    price: 3.50,
    category: 'drink',
    description: 'Premium sparkling water'
  },
  {
    id: 'drink-3',
    name: 'Fresh Lemonade',
    price: 5.00,
    category: 'drink',
    description: 'House-made lemonade'
  },

  // Wine
  {
    id: 'wine-1',
    name: 'House Red Wine',
    price: 45.00,
    category: 'wine',
    description: 'Bottle of house red wine'
  },
  {
    id: 'wine-2',
    name: 'House White Wine',
    price: 42.00,
    category: 'wine',
    description: 'Bottle of house white wine'
  },
  {
    id: 'wine-3',
    name: 'Champagne',
    price: 65.00,
    category: 'wine',
    description: 'Premium champagne bottle'
  }
]; 