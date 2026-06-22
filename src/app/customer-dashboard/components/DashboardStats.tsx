import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatsCardProps {
  title: string;
  value: string;
  icon: string;
  trend?: string;
  trendUp?: boolean;
}

interface DashboardStatsProps {
  className?: string;
}

const StatsCard = ({ title, value, icon, trend, trendUp }: StatsCardProps) => {
  return (
    <div className="bg-card rounded-xl p-6 shadow-warm border border-border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {trend && (
            <div className={`flex items-center mt-2 text-sm ${trendUp ? 'text-success' : 'text-error'}`}>
              <Icon 
                name={trendUp ? "ArrowTrendingUpIcon" : "ArrowTrendingDownIcon"} 
                size={16} 
                className="mr-1" 
              />
              <span>{trend}</span>
            </div>
          )}
        </div>
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name={icon as any} size={24} className="text-primary" />
        </div>
      </div>
    </div>
  );
};

const DashboardStats = ({ className = '' }: DashboardStatsProps) => {
  const stats = [
    {
      title: "Active Subscriptions",
      value: "3",
      icon: "CalendarIcon",
      trend: "+1 this month",
      trendUp: true
    },
    {
      title: "Total Orders",
      value: "127",
      icon: "ShoppingBagIcon",
      trend: "+12 this week",
      trendUp: true
    },
    {
      title: "Loyalty Points",
      value: "2,450",
      icon: "StarIcon",
      trend: "+150 earned",
      trendUp: true
    },
    {
      title: "Money Saved",
      value: "₹8,340",
      icon: "CurrencyRupeeIcon",
      trend: "vs dining out",
      trendUp: true
    }
  ];

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default DashboardStats;