import React from 'react';
import { MenuItem } from '../types';
import { Plus, Users } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToSeat: () => void;
  onAddShared: () => void;
  canAddToSeat: boolean;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  onAddToSeat,
  onAddShared,
  canAddToSeat
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'appetizer':
        return 'bg-orange-100 text-orange-800';
      case 'main':
        return 'bg-green-100 text-green-800';
      case 'dessert':
        return 'bg-pink-100 text-pink-800';
      case 'drink':
        return 'bg-blue-100 text-blue-800';
      case 'wine':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900">{item.name}</h3>
        <span className="text-lg font-bold text-primary-600">
          ${item.price.toFixed(2)}
        </span>
      </div>

      {item.description && (
        <p className="text-sm text-gray-600 mb-3">{item.description}</p>
      )}

      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${getCategoryColor(item.category)}`}>
          {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
        </span>

        <div className="flex space-x-2">
          {canAddToSeat && (
            <button
              onClick={onAddToSeat}
              className="flex items-center space-x-1 px-3 py-1 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add</span>
            </button>
          )}
          
          <button
            onClick={onAddShared}
            className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Users className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard; 