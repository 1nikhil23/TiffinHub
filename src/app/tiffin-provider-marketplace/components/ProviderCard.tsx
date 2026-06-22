import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Provider {
  id: string;
  name: string;
  image: string;
  alt: string;
  rating: number;
  reviewCount: number;
  cuisineTypes: string[];
  specialties: string[];
  preparationTime: string;
  minimumOrder: number;
  deliveryZones: string[];
  isVerified: boolean;
  isLive: boolean;
  priceRange: string;
  description: string;
  kitchenCertification: string;
  experienceYears: number;
  satisfactionScore: number;
}

interface ProviderCardProps {
  provider: Provider;
}

const ProviderCard = ({ provider }: ProviderCardProps) => {
  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-brand transition-all duration-300 group">
      {/* Provider Image */}
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={provider.image}
          alt={provider.alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Status Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          {provider.isVerified && (
            <div className="flex items-center space-x-1 bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
              <Icon name="CheckBadgeIcon" size={14} />
              <span>Verified</span>
            </div>
          )}
          {provider.isLive && (
            <div className="flex items-center space-x-1 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>Live Kitchen</span>
            </div>
          )}
        </div>

        {/* Price Range */}
        <div className="absolute top-3 right-3">
          <span className="bg-background/90 text-foreground px-2 py-1 rounded-full text-sm font-medium">
            {provider.priceRange}
          </span>
        </div>
      </div>

      {/* Provider Details */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-poppins font-semibold text-lg text-foreground mb-1">
              {provider.name}
            </h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Icon name="StarIcon" size={16} className="text-accent" />
                <span className="text-sm font-medium text-foreground">{provider.rating}</span>
                <span className="text-sm text-muted-foreground">({provider.reviewCount})</span>
              </div>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">{provider.experienceYears} years</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {provider.description}
        </p>

        {/* Cuisine Types */}
        <div className="flex flex-wrap gap-1 mb-3">
          {provider.cuisineTypes.slice(0, 3).map((cuisine) => (
            <span
              key={cuisine}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
            >
              {cuisine}
            </span>
          ))}
          {provider.cuisineTypes.length > 3 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
              +{provider.cuisineTypes.length - 3} more
            </span>
          )}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="ClockIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{provider.preparationTime}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CurrencyRupeeIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">Min ₹{provider.minimumOrder}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="MapPinIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{provider.deliveryZones[0]}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="HeartIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{provider.satisfactionScore}% happy</span>
          </div>
        </div>

        {/* Certification */}
        <div className="flex items-center space-x-2 mb-4 p-2 bg-muted rounded-lg">
          <Icon name="ShieldCheckIcon" size={16} className="text-success" />
          <span className="text-sm text-foreground font-medium">{provider.kitchenCertification}</span>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Link
            href={`/provider-dashboard?id=${provider.id}`}
            className="flex-1 bg-primary text-primary-foreground py-2 px-4 rounded-lg text-sm font-medium text-center hover:bg-primary/90 transition-colors"
          >
            View Menu
          </Link>
          <button className="p-2 border border-border rounded-lg hover:bg-muted transition-colors">
            <Icon name="HeartIcon" size={18} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;