import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface QuickAction {
  id: number;
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
  bgColor: string;
}

const QuickActions = () => {
  const quickActions: QuickAction[] = [
    {
      id: 1,
      title: 'Browse Providers',
      description: 'Discover verified home chefs in your area',
      icon: 'MagnifyingGlassIcon',
      href: '/tiffin-provider-marketplace',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 2,
      title: 'Start Subscription',
      description: 'Get daily meals delivered to your doorstep',
      icon: 'CalendarIcon',
      href: '/menu-subscription-hub',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      id: 3,
      title: 'Track Your Order',
      description: 'Follow your meal from kitchen to delivery',
      icon: 'MapIcon',
      href: '/live-order-tracking',
      color: 'text-cta',
      bgColor: 'bg-orange-100'
    },
    {
      id: 4,
      title: 'Join as Provider',
      description: 'Share your cooking skills and earn money',
      icon: 'PlusCircleIcon',
      href: '/provider-dashboard',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">
            Get Started in Minutes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're looking for delicious meals or want to share your cooking, 
            we make it simple to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action) => (
            <Link
              key={action.id}
              href={action.href}
              className="group p-6 bg-white rounded-xl border border-border hover:shadow-brand transition-warm"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 ${action.bgColor} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                <Icon name={action.icon as any} size={24} className={action.color} />
              </div>
              
              <h3 className="font-poppins font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {action.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4">
                {action.description}
              </p>
              
              <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
                Get Started
                <Icon name="ArrowRightIcon" size={16} className="ml-2" />
              </div>
            </Link>
          ))}
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-card border border-border rounded-lg">
            <Icon name="PhoneIcon" size={20} className="text-primary mr-3" />
            <span className="text-muted-foreground mr-2">Need help?</span>
            <a href="tel:+911800123456" className="font-medium text-primary hover:underline">
              1800-123-456
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickActions;