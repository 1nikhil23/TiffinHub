'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SortOption {
  value: string;
  label: string;
  icon: string;
}

interface SortDropdownProps {
  onSortChange: (sortBy: string) => void;
  currentSort: string;
}

const SortDropdown = ({ onSortChange, currentSort }: SortDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions: SortOption[] = [
    { value: 'rating', label: 'Highest Rated', icon: 'StarIcon' },
    { value: 'reviews', label: 'Most Reviews', icon: 'ChatBubbleLeftRightIcon' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'ArrowUpIcon' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'ArrowDownIcon' },
    { value: 'distance', label: 'Nearest First', icon: 'MapPinIcon' },
    { value: 'newest', label: 'Newest Providers', icon: 'ClockIcon' }
  ];

  const currentOption = sortOptions.find(option => option.value === currentSort) || sortOptions[0];

  const handleSortSelect = (value: string) => {
    onSortChange(value);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
      >
        <Icon name={currentOption.icon as any} size={18} className="text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">{currentOption.label}</span>
        <Icon 
          name={isOpen ? "ChevronUpIcon" : "ChevronDownIcon"} 
          size={16} 
          className="text-muted-foreground" 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-brand z-50">
          <div className="p-2">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSortSelect(option.value)}
                className={`flex items-center space-x-3 w-full px-3 py-2 rounded-md text-sm transition-colors ${
                  currentSort === option.value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-popover-foreground hover:bg-muted'
                }`}
              >
                <Icon name={option.icon as any} size={16} />
                <span>{option.label}</span>
                {currentSort === option.value && (
                  <Icon name="CheckIcon" size={16} className="ml-auto" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;