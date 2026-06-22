'use client';

import React, { useState, useEffect } from 'react';
import SubscriptionPlans from './SubscriptionPlans';
import MealCalendar from './MealCalendar';
import DietaryPreferences from './DietaryPreferences';
import NutritionalDashboard from './NutritionalDashboard';
import MealPlanCustomizer from './MealPlanCustomizer';
import SubscriptionManagement from './SubscriptionManagement';

const MenuSubscriptionInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState('plans');
  const [selectedPlan, setSelectedPlan] = useState('weekly');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-muted rounded w-1/3 mx-auto"></div>
            <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-64 bg-muted rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'plans', label: 'Subscription Plans', icon: 'CreditCardIcon' },
    { id: 'customize', label: 'Customize Meals', icon: 'Cog6ToothIcon' },
    { id: 'calendar', label: 'Meal Calendar', icon: 'CalendarIcon' },
    { id: 'preferences', label: 'Dietary Preferences', icon: 'HeartIcon' },
    { id: 'nutrition', label: 'Nutrition Dashboard', icon: 'ChartBarIcon' },
    { id: 'manage', label: 'Manage Subscriptions', icon: 'ClipboardDocumentListIcon' }
  ];

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'plans':
        return <SubscriptionPlans selectedPlan={selectedPlan} onPlanSelect={handlePlanSelect} />;
      case 'customize':
        return <MealPlanCustomizer />;
      case 'calendar':
        return <MealCalendar />;
      case 'preferences':
        return <DietaryPreferences />;
      case 'nutrition':
        return <NutritionalDashboard />;
      case 'manage':
        return <SubscriptionManagement />;
      default:
        return <SubscriptionPlans selectedPlan={selectedPlan} onPlanSelect={handlePlanSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-warm'
                    : 'bg-card text-foreground hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="transition-all duration-300">
          {renderActiveTab()}
        </div>

        {/* Call to Action */}
        {activeTab === 'plans' && (
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
              <h3 className="text-2xl font-poppins font-bold text-foreground mb-4">
                Ready to Start Your Tiffin Journey?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join thousands of satisfied customers who enjoy fresh, authentic home-cooked meals delivered daily. 
                Start with our flexible plans and customize as you go.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-primary text-white font-poppins font-semibold rounded-lg hover:bg-primary/90 transition-warm shadow-warm">
                  Subscribe Now
                </button>
                <button className="px-8 py-3 border border-primary text-primary font-poppins font-semibold rounded-lg hover:bg-primary hover:text-white transition-warm">
                  Try Sample Meal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuSubscriptionInteractive;