import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface FeaturedProvider {
  id: string;
  name: string;
  image: string;
  alt: string;
  specialty: string;
  rating: number;
  badge: string;
}

interface FeaturedProvidersProps {
  providers: FeaturedProvider[];
}

const FeaturedProviders = ({ providers }: FeaturedProvidersProps) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-poppins font-semibold text-foreground mb-1">
            Featured Providers
          </h3>
          <p className="text-sm text-muted-foreground">
            Handpicked chefs with exceptional quality and service
          </p>
        </div>
        <Link 
          href="/provider-dashboard"
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {providers.map((provider) => (
          <div key={provider.id} className="group cursor-pointer">
            <div className="relative mb-3">
              <div className="w-full h-24 rounded-lg overflow-hidden">
                <AppImage
                  src={provider.image}
                  alt={provider.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                  {provider.badge}
                </div>
              </div>
            </div>
            
            <div className="text-center pt-2">
              <h4 className="font-medium text-foreground mb-1">{provider.name}</h4>
              <p className="text-sm text-muted-foreground mb-2">{provider.specialty}</p>
              <div className="flex items-center justify-center space-x-1">
                <Icon name="StarIcon" size={14} className="text-accent" />
                <span className="text-sm font-medium text-foreground">{provider.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProviders;