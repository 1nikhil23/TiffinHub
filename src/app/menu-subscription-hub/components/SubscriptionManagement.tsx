'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Subscription {
  id: string;
  planName: string;
  provider: string;
  status: 'active' | 'paused' | 'cancelled';
  nextDelivery: string;
  price: number;
  mealsRemaining: number;
  totalMeals: number;
  startDate: string;
  endDate: string;
}

const SubscriptionManagement = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([
    {
      id: '1',
      planName: 'Weekly North Indian Plan',
      provider: 'Sharma Kitchen',
      status: 'active',
      nextDelivery: '2025-11-15',
      price: 750,
      mealsRemaining: 5,
      totalMeals: 7,
      startDate: '2025-11-10',
      endDate: '2025-11-16'
    },
    {
      id: '2',
      planName: 'Monthly South Indian Plan',
      provider: 'Chennai Tiffins',
      status: 'paused',
      nextDelivery: '2025-11-20',
      price: 2800,
      mealsRemaining: 22,
      totalMeals: 30,
      startDate: '2025-11-01',
      endDate: '2025-11-30'
    }
  ]);

  const [showCancelModal, setShowCancelModal] = useState<string | null>(null);

  const updateSubscriptionStatus = (id: string, status: 'active' | 'paused' | 'cancelled') => {
    setSubscriptions(prev => prev.map(sub => 
      sub.id === id ? { ...sub, status } : sub
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-accent bg-accent/10';
      case 'paused': return 'text-warning bg-warning/10';
      case 'cancelled': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return 'CheckCircleIcon';
      case 'paused': return 'PauseIcon';
      case 'cancelled': return 'XCircleIcon';
      default: return 'QuestionMarkCircleIcon';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const calculateProgress = (remaining: number, total: number) => {
    return ((total - remaining) / total) * 100;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-poppins font-bold text-foreground mb-2">
          Manage Your Subscriptions
        </h2>
        <p className="text-muted-foreground">
          Control your active meal plans and delivery schedules
        </p>
      </div>

      {/* Active Subscriptions */}
      <div className="space-y-4">
        {subscriptions.map(subscription => (
          <div key={subscription.id} className="bg-card rounded-xl p-6 shadow-warm border border-border">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Subscription Info */}
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-poppins font-bold text-foreground">
                    {subscription.planName}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 ${getStatusColor(subscription.status)}`}>
                    <Icon name={getStatusIcon(subscription.status) as any} size={14} />
                    <span className="capitalize">{subscription.status}</span>
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-3">by {subscription.provider}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Next Delivery</p>
                    <p className="font-semibold text-foreground">{formatDate(subscription.nextDelivery)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Monthly Cost</p>
                    <p className="font-semibold text-foreground">₹{subscription.price}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Plan Duration</p>
                    <p className="font-semibold text-foreground">
                      {formatDate(subscription.startDate)} - {formatDate(subscription.endDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Meals Progress</p>
                    <p className="font-semibold text-foreground">
                      {subscription.totalMeals - subscription.mealsRemaining}/{subscription.totalMeals}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Plan Progress</span>
                    <span className="text-sm font-semibold text-foreground">
                      {subscription.mealsRemaining} meals remaining
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${calculateProgress(subscription.mealsRemaining, subscription.totalMeals)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col space-y-2 lg:w-48">
                {subscription.status === 'active' && (
                  <>
                    <button
                      onClick={() => updateSubscriptionStatus(subscription.id, 'paused')}
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-warning text-white rounded-lg hover:bg-warning/90 transition-warm"
                    >
                      <Icon name="PauseIcon" size={16} />
                      <span>Pause Plan</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-primary hover:text-white transition-warm">
                      <Icon name="Cog6ToothIcon" size={16} />
                      <span>Modify Plan</span>
                    </button>
                  </>
                )}
                
                {subscription.status === 'paused' && (
                  <>
                    <button
                      onClick={() => updateSubscriptionStatus(subscription.id, 'active')}
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-warm"
                    >
                      <Icon name="PlayIcon" size={16} />
                      <span>Resume Plan</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-primary hover:text-white transition-warm">
                      <Icon name="Cog6ToothIcon" size={16} />
                      <span>Modify Plan</span>
                    </button>
                  </>
                )}

                {subscription.status !== 'cancelled' && (
                  <button
                    onClick={() => setShowCancelModal(subscription.id)}
                    className="flex items-center justify-center space-x-2 px-4 py-2 border border-error text-error rounded-lg hover:bg-error hover:text-white transition-warm"
                  >
                    <Icon name="XMarkIcon" size={16} />
                    <span>Cancel Plan</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-xl p-6 shadow-warm">
        <h3 className="text-lg font-poppins font-bold text-foreground mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-warm">
            <Icon name="PlusIcon" size={24} className="text-primary" />
            <div className="text-left">
              <p className="font-semibold text-foreground">Add New Plan</p>
              <p className="text-sm text-muted-foreground">Subscribe to more meal plans</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-warm">
            <Icon name="CalendarIcon" size={24} className="text-primary" />
            <div className="text-left">
              <p className="font-semibold text-foreground">Schedule Changes</p>
              <p className="text-sm text-muted-foreground">Modify delivery dates</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-warm">
            <Icon name="CreditCardIcon" size={24} className="text-primary" />
            <div className="text-left">
              <p className="font-semibold text-foreground">Payment Methods</p>
              <p className="text-sm text-muted-foreground">Update billing info</p>
            </div>
          </button>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-popover rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="ExclamationTriangleIcon" size={24} className="text-warning" />
              <h3 className="text-lg font-poppins font-bold text-popover-foreground">
                Cancel Subscription
              </h3>
            </div>
            
            <p className="text-muted-foreground mb-6">
              Are you sure you want to cancel this subscription? You'll lose access to remaining meals and any unused credits.
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCancelModal(null)}
                className="flex-1 px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-warm"
              >
                Keep Subscription
              </button>
              <button
                onClick={() => {
                  updateSubscriptionStatus(showCancelModal, 'cancelled');
                  setShowCancelModal(null);
                }}
                className="flex-1 px-4 py-2 bg-error text-white rounded-lg hover:bg-error/90 transition-warm"
              >
                Cancel Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionManagement;