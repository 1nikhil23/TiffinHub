import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
}

interface DashboardStatsProps {
  className?: string;
}

const StatCard = ({ title, value, change, changeType, icon }: StatCardProps) => {
  const changeColor = changeType === 'positive' ? 'text-success' : 
                     changeType === 'negative' ? 'text-error' : 'text-muted-foreground';
  
  const changeIcon = changeType === 'positive' ? 'ArrowUpIcon' : 
                    changeType === 'negative' ? 'ArrowDownIcon' : 'MinusIcon';

  return (
    <div className="bg-card rounded-lg p-6 shadow-warm border border-border">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Icon name={icon as any} size={24} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-1 ${changeColor}`}>
          <Icon name={changeIcon as any} size={16} />
          <span className="text-sm font-medium">{change}</span>
        </div>
      </div>
    </div>
  );
};

const DashboardStats = ({ className = '' }: DashboardStatsProps) => {
  const stats = [
    {
      title: 'Total Orders',
      value: '1,247',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: 'ShoppingBagIcon'
    },
    {
      title: 'Monthly Revenue',
      value: '₹45,680',
      change: '+8.2%',
      changeType: 'positive' as const,
      icon: 'CurrencyRupeeIcon'
    },
    {
      title: 'Active Subscriptions',
      value: '89',
      change: '+15.3%',
      changeType: 'positive' as const,
      icon: 'CalendarIcon'
    },
    {
      title: 'Customer Rating',
      value: '4.8',
      change: '+0.2',
      changeType: 'positive' as const,
      icon: 'StarIcon'
    }
  ];

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default DashboardStats;