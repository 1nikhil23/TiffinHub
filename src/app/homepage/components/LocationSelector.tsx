'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface LocationSelectorProps {
  currentLocation: string;
  onLocationChange: (location: string) => void;
}

const LocationSelector = ({ currentLocation, onLocationChange }: LocationSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const popularCities = [
    { name: 'Mumbai', state: 'Maharashtra' },
    { name: 'Delhi', state: 'Delhi' },
    { name: 'Bangalore', state: 'Karnataka' },
    { name: 'Hyderabad', state: 'Telangana' },
    { name: 'Chennai', state: 'Tamil Nadu' },
    { name: 'Pune', state: 'Maharashtra' },
    { name: 'Kolkata', state: 'West Bengal' },
    { name: 'Ahmedabad', state: 'Gujarat' }
  ];

  const handleLocationSelect = (cityName: string) => {
    onLocationChange(cityName);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white border border-border rounded-lg shadow-warm hover:shadow-brand transition-warm"
      >
        <Icon name="MapPinIcon" size={20} className="text-primary" />
        <span className="font-medium text-foreground">{currentLocation}</span>
        <Icon name="ChevronDownIcon" size={16} className="text-muted-foreground" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-border rounded-lg shadow-brand z-50">
          <div className="p-4">
            <h3 className="font-poppins font-semibold text-foreground mb-3">Select Your City</h3>
            <div className="grid grid-cols-2 gap-2">
              {popularCities.map((city) => (
                <button
                  key={city.name}
                  onClick={() => handleLocationSelect(city.name)}
                  className="text-left p-2 rounded-md hover:bg-muted transition-warm"
                >
                  <div className="font-medium text-foreground">{city.name}</div>
                  <div className="text-sm text-muted-foreground">{city.state}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationSelector;