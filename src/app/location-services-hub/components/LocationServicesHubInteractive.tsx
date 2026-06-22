'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Icon from '@/components/ui/AppIcon';

interface ServiceProvider {
  id: string;
  name: string;
  type: 'tiffin' | 'hotel';
  location: string;
  distance: string;
  rating: number;
  priceRange: string;
  specialties: string[];
  image: string;
  alt: string;
  deliveryTime?: string;
  availability: boolean;
  verified: boolean;
}

interface LocationOption {
  id: string;
  name: string;
  state: string;
  popularServices: number;
  coordinates: {lat: number;lng: number;};
}

const LocationServicesHubInteractive = () => {
  const [selectedLocation, setSelectedLocation] = useState('Gonda');
  const [activeFilter, setActiveFilter] = useState<'all' | 'tiffin' | 'hotel'>('all');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const locationOptions: LocationOption[] = [
  { id: '1', name: 'Gonda', state: 'Uttar Pradesh', popularServices: 45, coordinates: { lat: 27.1333, lng: 81.9614 } },
  { id: '2', name: 'Lucknow', state: 'Uttar Pradesh', popularServices: 156, coordinates: { lat: 26.8467, lng: 80.9462 } },
  { id: '3', name: 'Faizabad', state: 'Uttar Pradesh', popularServices: 78, coordinates: { lat: 26.7751, lng: 82.1490 } },
  { id: '4', name: 'Bahraich', state: 'Uttar Pradesh', popularServices: 32, coordinates: { lat: 27.5742, lng: 81.5937 } },
  { id: '5', name: 'Basti', state: 'Uttar Pradesh', popularServices: 28, coordinates: { lat: 26.8055, lng: 82.7392 } },
  { id: '6', name: 'Gorakhpur', state: 'Uttar Pradesh', popularServices: 89, coordinates: { lat: 26.7606, lng: 83.3732 } }];


  const serviceProviders: ServiceProvider[] = [
  {
    id: '1',
    name: 'Gonda Saree Tiffin Service',
    type: 'tiffin',
    location: 'Gonda, UP',
    distance: '0.5 km',
    rating: 4.8,
    priceRange: '₹80-150',
    specialties: ['Awadhi Cuisine', 'Dal Chawal', 'Seasonal Vegetables'],
    image: "https://images.unsplash.com/photo-1654762782546-8e1b87d8d924",
    alt: 'Traditional Indian tiffin with dal chawal and vegetables',
    deliveryTime: '30-45 mins',
    availability: true,
    verified: true
  },
  {
    id: '2',
    name: 'Heritage Hotel Gonda',
    type: 'hotel',
    location: 'Civil Lines, Gonda',
    distance: '1.2 km',
    rating: 4.3,
    priceRange: '₹1,500-3,000',
    specialties: ['AC Rooms', 'Restaurant', 'Conference Hall'],
    image: "https://images.unsplash.com/photo-1695093360120-490f21ca62a7",
    alt: 'Modern hotel lobby with comfortable seating area',
    availability: true,
    verified: true
  },
  {
    id: '3',
    name: 'Maa Ki Rasoi Tiffin',
    type: 'tiffin',
    location: 'Gonda Railway Station',
    distance: '0.8 km',
    rating: 4.6,
    priceRange: '₹60-120',
    specialties: ['Home Style', 'Pure Vegetarian', 'Fresh Rotis'],
    image: "https://images.unsplash.com/photo-1719978632014-2bb2a115d2bf",
    alt: 'Home-style Indian meal with fresh rotis and vegetables',
    deliveryTime: '25-40 mins',
    availability: true,
    verified: true
  },
  {
    id: '4',
    name: 'Royal Palace Hotel',
    type: 'hotel',
    location: 'NH-28, Gonda',
    distance: '2.5 km',
    rating: 4.1,
    priceRange: '₹1,200-2,500',
    specialties: ['Free WiFi', 'Parking', 'Multi-cuisine Restaurant'],
    image: "https://images.unsplash.com/photo-1649998419467-3b578da67878",
    alt: 'Hotel room with modern amenities and comfortable bed',
    availability: true,
    verified: true
  },
  {
    id: '5',
    name: 'Ghar Jaisa Khana Tiffin',
    type: 'tiffin',
    location: 'Colonelganj, Gonda',
    distance: '1.5 km',
    rating: 4.4,
    priceRange: '₹90-180',
    specialties: ['Regional Specials', 'Seasonal Menu', 'Healthy Options'],
    image: "https://images.unsplash.com/photo-1532421848714-6500b62673f8",
    alt: 'Traditional Indian thali with various regional dishes',
    deliveryTime: '35-50 mins',
    availability: false,
    verified: true
  },
  {
    id: '6',
    name: 'Comfort Inn Gonda',
    type: 'hotel',
    location: 'Bus Stand, Gonda',
    distance: '1.8 km',
    rating: 3.9,
    priceRange: '₹800-1,800',
    specialties: ['Budget Friendly', '24/7 Service', 'Clean Rooms'],
    image: "https://images.unsplash.com/photo-1619810230359-b2c2f61c49cd",
    alt: 'Budget hotel room with clean and simple amenities',
    availability: true,
    verified: false
  }];


  const filteredProviders = serviceProviders.filter((provider) => {
    if (activeFilter === 'all') return true;
    return provider.type === activeFilter;
  });

  const tiffinCount = serviceProviders.filter((p) => p.type === 'tiffin').length;
  const hotelCount = serviceProviders.filter((p) => p.type === 'hotel').length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Location Header Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsLocationModalOpen(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-card hover:bg-muted rounded-lg border border-border transition-warm">

                <Icon name="MapPinIcon" size={18} className="text-primary" />
                <span className="font-medium text-foreground">{selectedLocation}</span>
                <Icon name="ChevronDownIcon" size={16} className="text-muted-foreground" />
              </button>
              <div className="hidden md:block text-sm text-muted-foreground">
                Showing services in and around {selectedLocation}
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="ClockIcon" size={16} />
              <span>{isHydrated ? new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }) : '--:--'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-36 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
              Discover Local Services in <span className="text-primary">{selectedLocation}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Find authentic tiffin services and comfortable accommodations in {selectedLocation} and nearby regions. 
              Experience local flavors and hospitality with verified providers.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="text-2xl font-bold text-primary">{tiffinCount}</div>
                <div className="text-sm text-muted-foreground">Tiffin Services</div>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="text-2xl font-bold text-secondary">{hotelCount}</div>
                <div className="text-sm text-muted-foreground">Hotels</div>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="text-2xl font-bold text-accent">4.6⭐</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="text-2xl font-bold text-success">98%</div>
                <div className="text-sm text-muted-foreground">Verified</div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center mb-8 gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-6 py-3 rounded-full font-medium transition-warm ${
              activeFilter === 'all' ? 'bg-primary text-white shadow-warm' : 'bg-card text-foreground hover:bg-muted border border-border'}`
              }>

              All Services ({serviceProviders.length})
            </button>
            <button
              onClick={() => setActiveFilter('tiffin')}
              className={`px-6 py-3 rounded-full font-medium transition-warm ${
              activeFilter === 'tiffin' ?
              'bg-primary text-white shadow-warm' : 'bg-card text-foreground hover:bg-muted border border-border'}`
              }>

              <Icon name="HomeIcon" size={18} className="inline mr-2" />
              Tiffin Services ({tiffinCount})
            </button>
            <button
              onClick={() => setActiveFilter('hotel')}
              className={`px-6 py-3 rounded-full font-medium transition-warm ${
              activeFilter === 'hotel' ? 'bg-primary text-white shadow-warm' : 'bg-card text-foreground hover:bg-muted border border-border'}`
              }>

              <Icon name="BuildingOfficeIcon" size={18} className="inline mr-2" />
              Hotels ({hotelCount})
            </button>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredProviders.map((provider) =>
            <div key={provider.id} className="bg-card rounded-xl shadow-warm border border-border overflow-hidden hover:shadow-brand transition-all duration-300 group">
                <div className="relative h-48 overflow-hidden">
                  <img
                  src={provider.image}
                  alt={provider.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                  <div className="absolute top-4 left-4 flex items-center space-x-2">
                    {provider.verified &&
                  <span className="bg-success text-white text-xs px-2 py-1 rounded-full">
                        ✓ Verified
                      </span>
                  }
                    <span className={`text-xs px-2 py-1 rounded-full ${
                  provider.availability ? 'bg-success text-white' : 'bg-error text-white'}`
                  }>
                      {provider.availability ? 'Available' : 'Busy'}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  provider.type === 'tiffin' ?
                  'bg-primary text-white' : 'bg-secondary text-white'}`
                  }>
                      {provider.type === 'tiffin' ? '🍽️ Tiffin' : '🏨 Hotel'}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-poppins font-semibold text-foreground text-lg leading-tight">
                      {provider.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm">
                      <Icon name="StarIcon" size={14} className="text-yellow-500 fill-current" />
                      <span className="font-medium text-foreground">{provider.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Icon name="MapPinIcon" size={14} className="mr-1" />
                    <span className="mr-3">{provider.location}</span>
                    <span className="text-primary">{provider.distance}</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-foreground">{provider.priceRange}</span>
                    {provider.deliveryTime &&
                  <span className="text-sm text-muted-foreground">⏱️ {provider.deliveryTime}</span>
                  }
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {provider.specialties.slice(0, 3).map((specialty, index) =>
                  <span key={index} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                        {specialty}
                      </span>
                  )}
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg font-medium transition-warm">
                      {provider.type === 'tiffin' ? 'Order Now' : 'Book Room'}
                    </button>
                    <button className="p-2 border border-border rounded-lg hover:bg-muted transition-warm">
                      <Icon name="HeartIcon" size={18} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Regional Highlights */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-8 border border-primary/20 mb-12">
            <h2 className="text-2xl font-poppins font-bold text-foreground mb-4 text-center">
              {selectedLocation} Regional Highlights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="HomeIcon" size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Local Cuisine</h3>
                <p className="text-sm text-muted-foreground">
                  Authentic Awadhi flavors and traditional UP recipes prepared by local home chefs
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="ClockIcon" size={24} className="text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Quick Service</h3>
                <p className="text-sm text-muted-foreground">
                  Fast delivery within 30-45 minutes and instant hotel bookings
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="ShieldCheckIcon" size={24} className="text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Trusted Providers</h3>
                <p className="text-sm text-muted-foreground">
                  All providers are verified with FSSAI certification and quality assurance
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-card rounded-xl p-8 border border-border">
            <h2 className="text-2xl font-poppins font-bold text-foreground mb-4">
              Ready to Explore More Locations?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Discover services across Uttar Pradesh and beyond. Find your perfect tiffin service or hotel accommodation.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/authentication-portal"
                className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-poppins font-semibold transition-warm shadow-warm">

                Join as Customer
              </Link>
              <Link
                href="/authentication-portal"
                className="bg-secondary hover:bg-secondary/90 text-white px-6 py-3 rounded-lg font-poppins font-semibold transition-warm">

                Become Provider
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Location Selection Modal */}
      {isLocationModalOpen &&
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-xl shadow-brand border border-border w-full max-w-md max-h-[80vh] overflow-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-poppins font-bold text-foreground">Select Your Location</h2>
                <button
                onClick={() => setIsLocationModalOpen(false)}
                className="p-2 hover:bg-muted rounded-lg transition-warm">

                  <Icon name="XMarkIcon" size={20} className="text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-3">
                {locationOptions.map((location) =>
              <button
                key={location.id}
                onClick={() => {
                  setSelectedLocation(location.name);
                  setIsLocationModalOpen(false);
                }}
                className={`w-full text-left p-4 rounded-lg border transition-warm ${
                selectedLocation === location.name ?
                'border-primary bg-primary/10' : 'border-border hover:border-primary/50 hover:bg-muted'}`
                }>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground">{location.name}</div>
                        <div className="text-sm text-muted-foreground">{location.state}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-primary">{location.popularServices}</div>
                        <div className="text-xs text-muted-foreground">services</div>
                      </div>
                    </div>
                  </button>
              )}
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  Don't see your location? <span className="text-primary cursor-pointer hover:underline">Request to add it</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      }
    </div>);

};

export default LocationServicesHubInteractive;