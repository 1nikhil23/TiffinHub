'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import DashboardStats from './DashboardStats';
import RevenueChart from './RevenueChart';
import OrderManagement from './OrderManagement';
import MenuManagement from './MenuManagement';
import CustomerFeedback from './CustomerFeedback';
import BusinessInsights from './BusinessInsights';
import Icon from '@/components/ui/AppIcon';

interface ProviderDashboardInteractiveProps {
  className?: string;
}

const ProviderDashboardInteractive = ({ className = '' }: ProviderDashboardInteractiveProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState(3);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-32 bg-muted rounded-lg"></div>
                ))}
              </div>
              <div className="h-96 bg-muted rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'ChartBarIcon' },
    { id: 'orders', name: 'Orders', icon: 'ShoppingBagIcon' },
    { id: 'menu', name: 'Menu', icon: 'DocumentTextIcon' },
    { id: 'feedback', name: 'Reviews', icon: 'ChatBubbleLeftRightIcon' },
    { id: 'insights', name: 'Insights', icon: 'LightBulbIcon' }
  ];

  const quickActions = [
    {
      title: 'Add New Item',
      description: 'Create a new menu item',
      icon: 'PlusIcon',
      action: () => console.log('Add new item'),
      color: 'bg-primary'
    },
    {
      title: 'Update Availability',
      description: 'Manage item availability',
      icon: 'EyeIcon',
      action: () => console.log('Update availability'),
      color: 'bg-accent'
    },
    {
      title: 'View Analytics',
      description: 'Check performance metrics',
      icon: 'ChartBarIcon',
      action: () => setActiveTab('insights'),
      color: 'bg-secondary'
    },
    {
      title: 'Customer Support',
      description: 'Handle customer queries',
      icon: 'ChatBubbleLeftIcon',
      action: () => console.log('Customer support'),
      color: 'bg-cta'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <DashboardStats />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <RevenueChart />
              </div>
              <div>
                <div className="bg-card rounded-lg p-6 shadow-warm border border-border">
                  <h3 className="text-lg font-poppins font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        onClick={action.action}
                        className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-warm text-left"
                      >
                        <div className={`p-2 rounded-lg ${action.color}`}>
                          <Icon name={action.icon as any} size={16} className="text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{action.title}</p>
                          <p className="text-sm text-muted-foreground">{action.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'orders':
        return <OrderManagement />;
      case 'menu':
        return <MenuManagement />;
      case 'feedback':
        return <CustomerFeedback />;
      case 'insights':
        return <BusinessInsights />;
      default:
        return <DashboardStats />;
    }
  };

  return (
    <div className={`min-h-screen bg-background ${className}`}>
      <Header />
      
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-poppins font-bold text-foreground">Provider Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                Manage your tiffin service and grow your business
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 rounded-lg bg-card border border-border hover:bg-muted transition-warm">
                <Icon name="BellIcon" size={20} className="text-foreground" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              
              {/* Profile */}
              <div className="flex items-center space-x-3 p-2 rounded-lg bg-card border border-border">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="UserIcon" size={16} className="text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-foreground">Rajesh Kumar</p>
                  <p className="text-xs text-muted-foreground">Kitchen Owner</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-border mb-8">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-warm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                  }`}
                >
                  <Icon name={tab.icon as any} size={16} />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="pb-8">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboardInteractive;