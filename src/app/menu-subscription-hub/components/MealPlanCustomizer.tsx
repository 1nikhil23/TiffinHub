'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface MealOption {
  id: string;
  name: string;
  image: string;
  alt: string;
  provider: string;
  cuisine: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  price: number;
  rating: number;
  prepTime: number;
  tags: string[];
}

interface CustomMealPlan {
  breakfast: MealOption | null;
  lunch: MealOption | null;
  dinner: MealOption | null;
  snack: MealOption | null;
}

const MealPlanCustomizer = () => {
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');
  const [customPlan, setCustomPlan] = useState<CustomMealPlan>({
    breakfast: null,
    lunch: null,
    dinner: null,
    snack: null
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCuisine, setFilterCuisine] = useState('all');

  const mealOptions: MealOption[] = [
  {
    id: '1',
    name: 'Rajma Chawal with Pickle',
    image: "https://images.unsplash.com/photo-1730928650319-6ee3592661a4",
    alt: 'Traditional Indian rajma chawal served in white bowl with pickle and papad on wooden table',
    provider: 'Sharma Kitchen',
    cuisine: 'North Indian',
    calories: 450,
    protein: 18,
    carbs: 65,
    fat: 12,
    price: 120,
    rating: 4.5,
    prepTime: 25,
    tags: ['vegetarian', 'protein-rich', 'comfort-food']
  },
  {
    id: '2',
    name: 'South Indian Sambar Rice',
    image: "https://images.unsplash.com/photo-1692616726788-08f0359d9c27",
    alt: 'South Indian sambar rice with vegetables served in banana leaf with coconut chutney',
    provider: 'Chennai Tiffins',
    cuisine: 'South Indian',
    calories: 380,
    protein: 12,
    carbs: 58,
    fat: 8,
    price: 100,
    rating: 4.3,
    prepTime: 20,
    tags: ['vegetarian', 'low-fat', 'traditional']
  },
  {
    id: '3',
    name: 'Gujarati Thali Special',
    image: "https://images.unsplash.com/photo-1585468527567-6a6caa16a599",
    alt: 'Complete Gujarati thali with dal, sabzi, roti, rice and sweets arranged on steel plate',
    provider: 'Gujarat Kitchen',
    cuisine: 'Gujarati',
    calories: 520,
    protein: 20,
    carbs: 72,
    fat: 15,
    price: 150,
    rating: 4.7,
    prepTime: 30,
    tags: ['vegetarian', 'complete-meal', 'traditional']
  },
  {
    id: '4',
    name: 'Masala Dosa with Chutney',
    image: "https://images.unsplash.com/photo-1692616726788-08f0359d9c27",
    alt: 'Golden crispy masala dosa served with coconut chutney and sambar on banana leaf',
    provider: 'Bangalore Breakfast',
    cuisine: 'South Indian',
    calories: 320,
    protein: 10,
    carbs: 45,
    fat: 12,
    price: 80,
    rating: 4.4,
    prepTime: 15,
    tags: ['vegetarian', 'breakfast', 'crispy']
  },
  {
    id: '5',
    name: 'Punjabi Chole Bhature',
    image: "https://images.unsplash.com/photo-1561041392-06b82e3135d7",
    alt: 'Spicy punjabi chole served with fluffy bhature and pickled onions on traditional plate',
    provider: 'Punjab Kitchen',
    cuisine: 'North Indian',
    calories: 580,
    protein: 22,
    carbs: 78,
    fat: 18,
    price: 140,
    rating: 4.6,
    prepTime: 35,
    tags: ['vegetarian', 'spicy', 'hearty']
  },
  {
    id: '6',
    name: 'Mixed Fruit Salad Bowl',
    image: "https://images.unsplash.com/photo-1555411093-7440ae076e89",
    alt: 'Fresh mixed fruit salad with apple, banana, grapes and pomegranate in white ceramic bowl',
    provider: 'Healthy Bites',
    cuisine: 'Continental',
    calories: 150,
    protein: 3,
    carbs: 35,
    fat: 1,
    price: 60,
    rating: 4.2,
    prepTime: 10,
    tags: ['healthy', 'fresh', 'low-calorie']
  }];


  const cuisineTypes = ['all', 'North Indian', 'South Indian', 'Gujarati', 'Continental'];

  const filteredMeals = mealOptions.filter((meal) => {
    const matchesSearch = meal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    meal.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
    meal.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCuisine = filterCuisine === 'all' || meal.cuisine === filterCuisine;
    return matchesSearch && matchesCuisine;
  });

  const selectMeal = (meal: MealOption) => {
    setCustomPlan((prev) => ({
      ...prev,
      [selectedMealType]: meal
    }));
  };

  const removeMeal = (mealType: keyof CustomMealPlan) => {
    setCustomPlan((prev) => ({
      ...prev,
      [mealType]: null
    }));
  };

  const getTotalNutrition = () => {
    const meals = Object.values(customPlan).filter(Boolean) as MealOption[];
    return meals.reduce(
      (total, meal) => ({
        calories: total.calories + meal.calories,
        protein: total.protein + meal.protein,
        carbs: total.carbs + meal.carbs,
        fat: total.fat + meal.fat,
        price: total.price + meal.price
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0, price: 0 }
    );
  };

  const totalNutrition = getTotalNutrition();

  const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack'
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-poppins font-bold text-foreground mb-2">
          Customize Your Meal Plan
        </h2>
        <p className="text-muted-foreground">
          Build your perfect daily meal plan with our curated options
        </p>
      </div>

      {/* Current Meal Plan */}
      <div className="bg-card rounded-xl p-6 shadow-warm">
        <h3 className="text-lg font-poppins font-bold text-foreground mb-4">
          Your Custom Meal Plan
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Object.entries(mealTypeLabels).map(([type, label]) => {
            const meal = customPlan[type as keyof CustomMealPlan];
            return (
              <div
                key={type}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                selectedMealType === type ?
                'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`
                }
                onClick={() => setSelectedMealType(type as any)}>

                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{label}</h4>
                  {meal &&
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeMeal(type as keyof CustomMealPlan);
                    }}
                    className="text-error hover:text-error/80">

                      <Icon name="XMarkIcon" size={16} />
                    </button>
                  }
                </div>
                
                {meal ?
                <div className="space-y-2">
                    <div className="w-full h-20 rounded-lg overflow-hidden">
                      <AppImage
                      src={meal.image}
                      alt={meal.alt}
                      className="w-full h-full object-cover" />

                    </div>
                    <p className="text-sm font-medium text-foreground truncate">
                      {meal.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {meal.calories} cal • ₹{meal.price}
                    </p>
                  </div> :

                <div className="flex flex-col items-center justify-center h-24 text-muted-foreground">
                    <Icon name="PlusIcon" size={24} />
                    <p className="text-xs mt-1">Add {label.toLowerCase()}</p>
                  </div>
                }
              </div>);

          })}
        </div>

        {/* Nutrition Summary */}
        <div className="bg-muted rounded-lg p-4">
          <h4 className="font-semibold text-foreground mb-3">Daily Nutrition Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{totalNutrition.calories}</p>
              <p className="text-xs text-muted-foreground">Calories</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">{totalNutrition.protein}g</p>
              <p className="text-xs text-muted-foreground">Protein</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-secondary">{totalNutrition.carbs}g</p>
              <p className="text-xs text-muted-foreground">Carbs</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-error">{totalNutrition.fat}g</p>
              <p className="text-xs text-muted-foreground">Fat</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">₹{totalNutrition.price}</p>
              <p className="text-xs text-muted-foreground">Total Cost</p>
            </div>
          </div>
        </div>
      </div>

      {/* Meal Selection */}
      <div className="bg-card rounded-xl p-6 shadow-warm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-poppins font-bold text-foreground">
            Select {mealTypeLabels[selectedMealType]}
          </h3>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Icon name="MagnifyingGlassIcon" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search meals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />

            </div>
            <select
              value={filterCuisine}
              onChange={(e) => setFilterCuisine(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">

              {cuisineTypes.map((cuisine) =>
              <option key={cuisine} value={cuisine}>
                  {cuisine === 'all' ? 'All Cuisines' : cuisine}
                </option>
              )}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMeals.map((meal) =>
          <div
            key={meal.id}
            className="border border-border rounded-lg overflow-hidden hover:shadow-brand transition-all duration-200 cursor-pointer"
            onClick={() => selectMeal(meal)}>

              <div className="h-40 overflow-hidden">
                <AppImage
                src={meal.image}
                alt={meal.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-200" />

              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground text-sm">{meal.name}</h4>
                  <span className="text-lg font-bold text-primary">₹{meal.price}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">by {meal.provider}</p>
                
                <div className="flex items-center space-x-4 mb-3 text-xs text-muted-foreground">
                  <span>{meal.calories} cal</span>
                  <span>{meal.protein}g protein</span>
                  <span>{meal.prepTime} min</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Icon name="StarIcon" size={14} className="text-warning" />
                    <span className="text-xs text-foreground">{meal.rating}</span>
                  </div>
                  <span className="text-xs bg-muted px-2 py-1 rounded-full text-foreground">
                    {meal.cuisine}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-1 mt-2">
                  {meal.tags.slice(0, 2).map((tag) =>
                <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      {tag}
                    </span>
                )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default MealPlanCustomizer;