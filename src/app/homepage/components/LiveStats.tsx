'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Stat {
  id: number;
  label: string;
  value: number;
  suffix: string;
  icon: string;
  color: string;
}

const LiveStats = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [animatedValues, setAnimatedValues] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const stats: Stat[] = [
    {
      id: 1,
      label: 'Active Orders Today',
      value: 2847,
      suffix: '',
      icon: 'ShoppingBagIcon',
      color: 'text-accent'
    },
    {
      id: 2,
      label: 'Verified Providers',
      value: 1250,
      suffix: '+',
      icon: 'UserGroupIcon',
      color: 'text-primary'
    },
    {
      id: 3,
      label: 'Happy Customers',
      value: 50000,
      suffix: '+',
      icon: 'HeartIcon',
      color: 'text-error'
    },
    {
      id: 4,
      label: 'Meals Delivered',
      value: 98.9,
      suffix: '%',
      icon: 'TruckIcon',
      color: 'text-success'
    }
  ];

  useEffect(() => {
    if (!isHydrated) return;

    const animateValues = () => {
      stats.forEach((stat, index) => {
        let current = 0;
        const increment = stat.value / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.value) {
            current = stat.value;
            clearInterval(timer);
          }
          setAnimatedValues(prev => {
            const newValues = [...prev];
            newValues[index] = current;
            return newValues;
          });
        }, 30);
      });
    };

    const timer = setTimeout(animateValues, 500);
    return () => clearTimeout(timer);
  }, [isHydrated, stats]);

  if (!isHydrated) {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.id} className="text-center p-6">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4`}>
                  <Icon name={stat.icon as any} size={24} className="text-primary" />
                </div>
                <div className="text-3xl font-poppins font-bold text-foreground mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-poppins font-bold text-foreground mb-2">
            Real-Time Platform Activity
          </h2>
          <p className="text-muted-foreground">
            Live updates from our growing community
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-warm transition-warm"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4`}>
                <Icon name={stat.icon as any} size={24} className={stat.color} />
              </div>
              <div className={`text-3xl font-poppins font-bold mb-2 ${stat.color}`}>
                {stat.id === 4 
                  ? animatedValues[index].toFixed(1)
                  : Math.floor(animatedValues[index]).toLocaleString('en-IN')
                }{stat.suffix}
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Live Indicator */}
        <div className="flex items-center justify-center mt-8">
          <div className="flex items-center px-4 py-2 bg-accent/10 text-accent rounded-full">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse mr-2" />
            <span className="text-sm font-medium">Live Updates</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveStats;