'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterOptions {
  cuisineTypes: string[];
  dietaryRestrictions: string[];
  priceRanges: string[];
  deliveryZones: string[];
  ratings: number[];
}

interface FilterSidebarProps {
  filters: FilterOptions;
  onFilterChange: (filterType: string, value: string | number) => void;
  activeFilters: Record<string, any>;
}

const FilterSidebar = ({ filters, onFilterChange, activeFilters }: FilterSidebarProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const filterSections = [
    {
      title: 'Cuisine Type',
      key: 'cuisineTypes',
      options: filters.cuisineTypes,
      icon: 'SparklesIcon'
    },
    {
      title: 'Dietary Preferences',
      key: 'dietaryRestrictions',
      options: filters.dietaryRestrictions,
      icon: 'HeartIcon'
    },
    {
      title: 'Price Range',
      key: 'priceRanges',
      options: filters.priceRanges,
      icon: 'CurrencyRupeeIcon'
    },
    {
      title: 'Delivery Zones',
      key: 'deliveryZones',
      options: filters.deliveryZones,
      icon: 'MapPinIcon'
    }
  ];

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full px-4 py-3 bg-card rounded-lg border border-border"
        >
          <span className="font-medium text-foreground">Filters</span>
          <Icon 
            name={isExpanded ? "ChevronUpIcon" : "ChevronDownIcon"} 
            size={20} 
            className="text-muted-foreground"
          />
        </button>
      </div>

      {/* Filter Sidebar */}
      <div className={`bg-card rounded-lg border border-border p-6 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-poppins font-semibold text-foreground">Filters</h3>
          <button
            onClick={() => onFilterChange('clear', 'all')}
            className="text-sm text-primary hover:text-primary/80 font-medium"
          >
            Clear All
          </button>
        </div>

        <div className="space-y-6">
          {/* Rating Filter */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="StarIcon" size={18} className="text-accent" />
              <h4 className="font-medium text-foreground">Rating</h4>
            </div>
            <div className="space-y-2">
              {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeFilters.ratings?.includes(rating)}
                    onChange={() => onFilterChange('ratings', rating)}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  <div className="flex items-center space-x-1">
                    <span className="text-sm text-foreground">{rating}+</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Icon
                          key={i}
                          name="StarIcon"
                          size={14}
                          className={i < Math.floor(rating) ? "text-accent" : "text-muted-foreground"}
                        />
                      ))}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Dynamic Filter Sections */}
          {filterSections.map((section) => (
            <div key={section.key}>
              <div className="flex items-center space-x-2 mb-3">
                <Icon name={section.icon as any} size={18} className="text-accent" />
                <h4 className="font-medium text-foreground">{section.title}</h4>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {section.options.map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activeFilters[section.key]?.includes(option)}
                      onChange={() => onFilterChange(section.key, option)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-foreground">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;