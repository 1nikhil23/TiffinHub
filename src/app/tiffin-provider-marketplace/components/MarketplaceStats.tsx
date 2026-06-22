import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface MarketplaceStatsProps {
  totalProviders: number;
  activeOrders: number;
  citiesCovered: number;
  customerSatisfaction: number;
}

const MarketplaceStats = ({ 
  totalProviders, 
  activeOrders, 
  citiesCovered, 
  customerSatisfaction 
}: MarketplaceStatsProps) => {
  const stats = [
    {
      icon: 'UserGroupIcon',
      value: totalProviders.toLocaleString(),
      label: 'Verified Providers',
      color: 'text-primary'
    },
    {
      icon: 'ShoppingBagIcon',
      value: activeOrders.toLocaleString(),
      label: 'Active Orders Today',
      color: 'text-accent'
    },
    {
      icon: 'MapPinIcon',
      value: citiesCovered.toString(),
      label: 'Cities Covered',
      color: 'text-secondary'
    },
    {
      icon: 'HeartIcon',
      value: `${customerSatisfaction}%`,
      label: 'Customer Satisfaction',
      color: 'text-success'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-muted rounded-full">
                <Icon name={stat.icon as any} size={24} className={stat.color} />
              </div>
            </div>
            <div className="text-2xl font-poppins font-bold text-foreground mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketplaceStats;