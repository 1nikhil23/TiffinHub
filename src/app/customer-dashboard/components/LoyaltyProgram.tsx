'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Reward {
  id: string;
  title: string;
  description: string;
  points: number;
  type: 'discount' | 'free_meal' | 'cashback' | 'special';
  isAvailable: boolean;
  expiryDate?: string;
}

interface LoyaltyProgramProps {
  className?: string;
}

const LoyaltyProgram = ({ className = '' }: LoyaltyProgramProps) => {
  const [selectedTab, setSelectedTab] = useState<'points' | 'rewards' | 'history'>('points');
  
  const currentPoints = 2450;
  const nextTierPoints = 3000;
  const progressPercentage = (currentPoints / nextTierPoints) * 100;

  const rewards: Reward[] = [
    {
      id: "reward_001",
      title: "₹50 Off Next Order",
      description: "Valid on orders above ₹200",
      points: 500,
      type: "discount",
      isAvailable: true,
      expiryDate: "Dec 31, 2024"
    },
    {
      id: "reward_002",
      title: "Free Dessert",
      description: "Complimentary sweet with any meal",
      points: 300,
      type: "free_meal",
      isAvailable: true
    },
    {
      id: "reward_003",
      title: "10% Cashback",
      description: "On your next 3 orders",
      points: 800,
      type: "cashback",
      isAvailable: true,
      expiryDate: "Nov 30, 2024"
    },
    {
      id: "reward_004",
      title: "Premium Thali",
      description: "Free upgrade to premium meal",
      points: 1200,
      type: "special",
      isAvailable: false
    }
  ];

  const recentActivity = [
    { date: "Nov 14, 2024", action: "Earned 50 points", description: "Order from Amma\'s Kitchen" },
    { date: "Nov 13, 2024", action: "Redeemed 500 points", description: "₹50 discount used" },
    { date: "Nov 12, 2024", action: "Earned 30 points", description: "Order from Mumbai Street Food" },
    { date: "Nov 11, 2024", action: "Earned 40 points", description: "Order from Ghar Jaisa Khana" }
  ];

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'discount': return 'ReceiptPercentIcon';
      case 'free_meal': return 'GiftIcon';
      case 'cashback': return 'CurrencyRupeeIcon';
      case 'special': return 'StarIcon';
      default: return 'GiftIcon';
    }
  };

  const getRewardColor = (type: string) => {
    switch (type) {
      case 'discount': return 'text-primary bg-primary/10';
      case 'free_meal': return 'text-success bg-success/10';
      case 'cashback': return 'text-accent bg-accent/10';
      case 'special': return 'text-warning bg-warning/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className={`bg-card rounded-xl p-6 shadow-warm border border-border ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="StarIcon" size={24} className="text-warning" variant="solid" />
          <h2 className="text-xl font-poppins font-semibold text-foreground">Loyalty Program</h2>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-primary">{currentPoints.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Available Points</p>
        </div>
      </div>

      {/* Progress to Next Tier */}
      <div className="mb-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Gold Member</span>
          <span className="text-xs text-muted-foreground">{nextTierPoints - currentPoints} points to Platinum</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-muted rounded-lg p-1">
        {[
          { key: 'points', label: 'Points', icon: 'StarIcon' },
          { key: 'rewards', label: 'Rewards', icon: 'GiftIcon' },
          { key: 'history', label: 'History', icon: 'ClockIcon' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSelectedTab(tab.key as any)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-warm ${
              selectedTab === tab.key
                ? 'bg-background text-foreground shadow-warm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab.icon as any} size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {selectedTab === 'points' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-background rounded-lg border border-border">
              <Icon name="CalendarIcon" size={24} className="text-primary mx-auto mb-2" />
              <p className="text-lg font-semibold text-foreground">150</p>
              <p className="text-xs text-muted-foreground">Points This Month</p>
            </div>
            <div className="text-center p-4 bg-background rounded-lg border border-border">
              <Icon name="TrophyIcon" size={24} className="text-warning mx-auto mb-2" />
              <p className="text-lg font-semibold text-foreground">8,750</p>
              <p className="text-xs text-muted-foreground">Total Earned</p>
            </div>
          </div>
          
          <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="InformationCircleIcon" size={16} className="text-accent" />
              <span className="text-sm font-medium text-accent">How to Earn Points</span>
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Earn 1 point for every ₹10 spent</li>
              <li>• Bonus 50 points for first order of the day</li>
              <li>• Double points on weekend orders</li>
              <li>• 100 points for referring friends</li>
            </ul>
          </div>
        </div>
      )}

      {selectedTab === 'rewards' && (
        <div className="space-y-3">
          {rewards.map((reward) => (
            <div key={reward.id} className={`p-4 rounded-lg border transition-warm ${
              reward.isAvailable 
                ? 'border-border bg-background hover:shadow-warm cursor-pointer' 
                : 'border-muted bg-muted/50 opacity-60'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getRewardColor(reward.type)}`}>
                    <Icon name={getRewardIcon(reward.type) as any} size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{reward.title}</h3>
                    <p className="text-xs text-muted-foreground">{reward.description}</p>
                    {reward.expiryDate && (
                      <p className="text-xs text-error mt-1">Expires: {reward.expiryDate}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-primary">{reward.points} pts</p>
                  <button 
                    className={`text-xs px-3 py-1 rounded-full mt-1 transition-warm ${
                      reward.isAvailable && currentPoints >= reward.points
                        ? 'bg-primary text-white hover:bg-primary/90' :'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                    disabled={!reward.isAvailable || currentPoints < reward.points}
                  >
                    {reward.isAvailable ? 'Redeem' : 'Locked'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTab === 'history' && (
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-background rounded-lg border border-border">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="ClockIcon" size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.date}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LoyaltyProgram;