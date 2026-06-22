'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import LocationSelector from './LocationSelector';
import HeroSection from './HeroSection';
import TrustBadges from './TrustBadges';
import PopularProviders from './PopularProviders';
import RegionalCuisines from './RegionalCuisines';
import LiveStats from './LiveStats';
import QuickActions from './QuickActions';

const HomepageInteractive = () => {
  const [currentLocation, setCurrentLocation] = useState('Mumbai');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    // Check for saved location preference
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      setCurrentLocation(savedLocation);
    }
  }, []);

  const handleLocationChange = (location: string) => {
    setCurrentLocation(location);
    if (isHydrated) {
      localStorage.setItem('userLocation', location);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Location Selector Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <LocationSelector 
              currentLocation={currentLocation}
              onLocationChange={handleLocationChange}
            />
            <div className="hidden md:flex items-center text-sm text-muted-foreground">
              <span>Delivering fresh meals in {currentLocation}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-32">
        <HeroSection />
        <TrustBadges />
        <PopularProviders />
        <RegionalCuisines />
        <LiveStats />
        <QuickActions />
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-bold">TiffinHub India</h3>
                  <p className="text-sm opacity-80">Ghar jaisa khana, har din</p>
                </div>
              </div>
              <p className="text-sm opacity-80 max-w-md">
                Connecting hearts through authentic flavors. India's first unified platform 
                for home-cooked meals and regional cuisines.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="/tiffin-provider-marketplace" className="hover:text-primary transition-colors">Find Providers</a></li>
                <li><a href="/menu-subscription-hub" className="hover:text-primary transition-colors">Subscriptions</a></li>
                <li><a href="/live-order-tracking" className="hover:text-primary transition-colors">Track Orders</a></li>
                <li><a href="/provider-dashboard" className="hover:text-primary transition-colors">Join as Provider</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="tel:+911800123456" className="hover:text-primary transition-colors">1800-123-456</a></li>
                <li><a href="mailto:support@tiffinhub.in" className="hover:text-primary transition-colors">support@tiffinhub.in</a></li>
                <li><span>24/7 Customer Care</span></li>
                <li><span>Food Safety Helpline</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-80">
            <p>&copy; {new Date().getFullYear()} TiffinHub India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomepageInteractive;