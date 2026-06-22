import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface TrustBadge {
  id: number;
  title: string;
  description: string;
  icon: string;
  value: string;
}

const TrustBadges = () => {
  const trustBadges: TrustBadge[] = [
    {
      id: 1,
      title: 'FSSAI Certified',
      description: 'All kitchens verified by Food Safety Authority',
      icon: 'ShieldCheckIcon',
      value: '100%'
    },
    {
      id: 2,
      title: 'Hygiene Rated',
      description: 'Regular quality inspections & ratings',
      icon: 'StarIcon',
      value: '4.8/5'
    },
    {
      id: 3,
      title: 'Fresh Daily',
      description: 'Meals prepared fresh every morning',
      icon: 'ClockIcon',
      value: '6 AM'
    },
    {
      id: 4,
      title: 'Safe Delivery',
      description: 'Contactless & temperature controlled',
      icon: 'TruckIcon',
      value: '99.9%'
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-poppins font-bold text-foreground mb-2">
            Trusted by 50,000+ Happy Customers
          </h2>
          <p className="text-muted-foreground">
            Your safety and satisfaction is our top priority
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustBadges.map((badge) => (
            <div
              key={badge.id}
              className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-warm transition-warm"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                <Icon name={badge.icon as any} size={24} className="text-primary" />
              </div>
              <div className="text-2xl font-poppins font-bold text-primary mb-1">
                {badge.value}
              </div>
              <h3 className="font-semibold text-foreground mb-2">{badge.title}</h3>
              <p className="text-sm text-muted-foreground">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;