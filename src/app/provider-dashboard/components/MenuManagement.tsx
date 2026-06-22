'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  alt: string;
  isAvailable: boolean;
  preparationTime: number;
  ingredients: string[];
  nutritionalInfo: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
}

interface MenuManagementProps {
  className?: string;
}

const MenuManagement = ({ className = '' }: MenuManagementProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const menuItems: MenuItem[] = [
  {
    id: 'item_001',
    name: 'Dal Chawal Combo',
    description: 'Traditional yellow dal with steamed basmati rice, served with pickle and papad',
    price: 120,
    category: 'North Indian',
    image: "https://images.unsplash.com/photo-1618935319882-926a7b25c38f",
    alt: 'Bowl of yellow dal with white basmati rice, pickle and crispy papad on traditional brass plate',
    isAvailable: true,
    preparationTime: 15,
    ingredients: ['Yellow Dal', 'Basmati Rice', 'Turmeric', 'Cumin', 'Ginger', 'Garlic'],
    nutritionalInfo: {
      calories: 380,
      protein: '14g',
      carbs: '68g',
      fat: '6g'
    }
  },
  {
    id: 'item_002',
    name: 'South Indian Thali',
    description: 'Complete meal with sambar, rasam, vegetable curry, rice, and coconut chutney',
    price: 180,
    category: 'South Indian',
    image: "https://images.unsplash.com/photo-1715860768502-2303a99f50a2",
    alt: 'Traditional South Indian thali with multiple small bowls containing sambar, rasam, vegetables on banana leaf',
    isAvailable: true,
    preparationTime: 20,
    ingredients: ['Rice', 'Toor Dal', 'Tamarind', 'Coconut', 'Curry Leaves', 'Mustard Seeds'],
    nutritionalInfo: {
      calories: 450,
      protein: '16g',
      carbs: '78g',
      fat: '8g'
    }
  },
  {
    id: 'item_003',
    name: 'Rajma Rice Bowl',
    description: 'Kidney beans curry cooked in rich tomato gravy served with jeera rice',
    price: 140,
    category: 'North Indian',
    image: "https://images.unsplash.com/photo-1628432017781-49e012d769b3",
    alt: 'Red kidney bean curry in thick tomato gravy served over cumin-flavored rice in ceramic bowl',
    isAvailable: false,
    preparationTime: 25,
    ingredients: ['Rajma', 'Tomatoes', 'Onions', 'Rice', 'Cumin', 'Garam Masala'],
    nutritionalInfo: {
      calories: 420,
      protein: '18g',
      carbs: '72g',
      fat: '7g'
    }
  },
  {
    id: 'item_004',
    name: 'Gujarati Thali',
    description: 'Traditional Gujarati meal with dal, sabzi, roti, rice, and sweet dish',
    price: 200,
    category: 'Gujarati',
    image: "https://images.unsplash.com/photo-1585468527567-6a6caa16a599",
    alt: 'Colorful Gujarati thali with multiple small portions of vegetables, dal, roti and sweets on steel plate',
    isAvailable: true,
    preparationTime: 30,
    ingredients: ['Wheat Flour', 'Mixed Vegetables', 'Jaggery', 'Ghee', 'Turmeric', 'Coriander'],
    nutritionalInfo: {
      calories: 520,
      protein: '15g',
      carbs: '85g',
      fat: '12g'
    }
  }];


  const categories = ['all', ...Array.from(new Set(menuItems.map((item) => item.category)))];

  const filteredItems = selectedCategory === 'all' ?
  menuItems :
  menuItems.filter((item) => item.category === selectedCategory);

  const toggleAvailability = (itemId: string) => {
    // Mock toggle - in real app this would call an API
    console.log(`Toggling availability for item ${itemId}`);
  };

  return (
    <div className={`bg-card rounded-lg shadow-warm border border-border ${className}`}>
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-poppins font-semibold text-foreground">Menu Management</h3>
            <p className="text-sm text-muted-foreground">Manage your menu items, pricing, and availability</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-warm">

            <Icon name="PlusIcon" size={16} />
            <span className="font-medium">Add Item</span>
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) =>
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1 text-sm font-medium rounded-full transition-warm ${
            selectedCategory === category ?
            'bg-primary text-primary-foreground' :
            'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'}`
            }>

              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredItems.map((item) =>
          <div
            key={item.id}
            className={`border rounded-lg p-4 transition-warm ${
            item.isAvailable ?
            'border-border hover:shadow-warm' :
            'border-error/30 bg-error/5'}`
            }>

              <div className="flex space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-lg overflow-hidden">
                    <AppImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover" />

                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-poppins font-semibold text-foreground">{item.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-lg font-bold text-primary">₹{item.price}</span>
                        <span className="text-sm text-muted-foreground">
                          <Icon name="ClockIcon" size={14} className="inline mr-1" />
                          {item.preparationTime} mins
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                      onClick={() => toggleAvailability(item.id)}
                      className={`p-2 rounded-lg transition-warm ${
                      item.isAvailable ?
                      'bg-success/10 text-success hover:bg-success/20' : 'bg-error/10 text-error hover:bg-error/20'}`
                      }>

                        <Icon
                        name={item.isAvailable ? "EyeIcon" : "EyeSlashIcon"}
                        size={16} />

                      </button>
                      <button
                      onClick={() => setEditingItem(item)}
                      className="p-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-warm">

                        <Icon name="PencilIcon" size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground mb-1">Nutritional Info:</p>
                        <div className="space-y-1">
                          <p className="text-foreground">{item.nutritionalInfo.calories} cal</p>
                          <p className="text-foreground">Protein: {item.nutritionalInfo.protein}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Key Ingredients:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.ingredients.slice(0, 3).map((ingredient, index) =>
                        <span
                          key={index}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">

                              {ingredient}
                            </span>
                        )}
                          {item.ingredients.length > 3 &&
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                              +{item.ingredients.length - 3} more
                            </span>
                        }
                        </div>
                      </div>
                    </div>
                  </div>

                  {!item.isAvailable &&
                <div className="mt-3 p-2 bg-error/10 border border-error/20 rounded-lg">
                      <p className="text-sm text-error font-medium">
                        <Icon name="ExclamationTriangleIcon" size={14} className="inline mr-1" />
                        Currently Unavailable
                      </p>
                    </div>
                }
                </div>
              </div>
            </div>
          )}
        </div>

        {filteredItems.length === 0 &&
        <div className="text-center py-8">
            <Icon name="DocumentIcon" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No menu items found for the selected category</p>
          </div>
        }
      </div>
    </div>);

};

export default MenuManagement;