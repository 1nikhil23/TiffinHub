'use client';

import React, { useState, useEffect } from 'react';
import DashboardStats from './DashboardStats';
import ActiveSubscriptions from './ActiveSubscriptions';
import RecentOrders from './RecentOrders';
import FavoriteProviders from './FavoriteProviders';
import QuickActions from './QuickActions';
import PersonalizedRecommendations from './PersonalizedRecommendations';
import LoyaltyProgram from './LoyaltyProgram';

interface CustomerDashboardInteractiveProps {
  className?: string;
}

const CustomerDashboardInteractive = ({ className = '' }: CustomerDashboardInteractiveProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    setIsHydrated(true);
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      setCurrentTime(timeString);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    
    return () => clearInterval(interval);
  }, []);

  if (!isHydrated) {
    return (
      <div className={`min-h-screen bg-background ${className}`}>
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded-xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-96 bg-muted rounded-xl"></div>
            <div className="h-96 bg-muted rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-poppins font-bold text-foreground">
                Welcome back, Nikhil! 👋
              </h1>
              <p className="text-muted-foreground mt-1">
                {isHydrated && currentTime && `Current time: ${currentTime} • `}
                Ready for your next delicious meal?
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Today's Weather</p>
                <p className="font-medium text-foreground">28°C • Sunny ☀️</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Stats */}
        <DashboardStats className="mb-8" />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Primary Actions */}
          <div className="lg:col-span-2 space-y-8">
            <ActiveSubscriptions />
            <RecentOrders />
            <PersonalizedRecommendations />
          </div>

          {/* Right Column - Secondary Info */}
          <div className="space-y-8">
            <QuickActions />
            <FavoriteProviders />
            <LoyaltyProgram />
          </div>
        </div>

        {/* Bottom Section - Additional Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Dietary Goals Card */}
          <div className="bg-card rounded-xl p-6 shadow-warm border border-border">
            <h3 className="font-poppins font-semibold text-foreground mb-4">Dietary Goals</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Calories Today</span>
                <span className="font-medium text-foreground">1,240 / 1,800</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: '69%' }}></div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Protein: 45g</span>
                <span>Carbs: 180g</span>
                <span>Fat: 35g</span>
              </div>
            </div>
          </div>

          {/* Referral Program Card */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20">
            <h3 className="font-poppins font-semibold text-foreground mb-2">Refer & Earn</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Invite friends and earn ₹100 for each successful referral
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Referrals: 3</span>
              <button className="px-3 py-1 bg-primary text-white text-xs rounded-full hover:bg-primary/90 transition-warm">
                Invite Now
              </button>
            </div>
          </div>

          {/* Support Card */}
          <div className="bg-card rounded-xl p-6 shadow-warm border border-border">
            <h3 className="font-poppins font-semibold text-foreground mb-4">Need Help?</h3>
            <div className="space-y-2">
              <button className="w-full text-left p-2 text-sm text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-warm">
                Order Issues
              </button>
              <button className="w-full text-left p-2 text-sm text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-warm">
                Payment Help
              </button>
              <button className="w-full text-left p-2 text-sm text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-warm">
                Account Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboardInteractive;