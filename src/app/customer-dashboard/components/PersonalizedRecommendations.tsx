import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Recommendation {
  id: string;
  type: 'provider' | 'meal' | 'cuisine';
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  reason: string;
  rating?: number;
  price?: number;
  deliveryTime?: string;
  discount?: string;
}

interface PersonalizedRecommendationsProps {
  className?: string;
}

const PersonalizedRecommendations = ({ className = '' }: PersonalizedRecommendationsProps) => {
  const recommendations: Recommendation[] = [
  {
    id: "rec_001",
    type: "provider",
    title: "Bengali Delights",
    subtitle: "Authentic Bengali Cuisine",
    image: "https://images.unsplash.com/photo-1704728233642-7a03de4e1e19",
    alt: "Traditional Bengali fish curry with rice and vegetables on banana leaf",
    reason: "Based on your love for fish curry",
    rating: 4.7,
    deliveryTime: "25-30 mins",
    discount: "20% off first order"
  },
  {
    id: "rec_002",
    type: "meal",
    title: "Chole Bhature Combo",
    subtitle: "Punjabi Tadka Special",
    image: "https://images.unsplash.com/photo-1561041392-06b82e3135d7",
    alt: "Fluffy bhature bread with spicy chole curry and pickled onions",
    reason: "Perfect for your weekend cravings",
    price: 140,
    rating: 4.5
  },
  {
    id: "rec_003",
    type: "cuisine",
    title: "Gujarati Thali",
    subtitle: "Sweet & Savory Delights",
    image: "https://images.unsplash.com/photo-1729685048187-99f955ba603d",
    alt: "Complete Gujarati thali with dhokla, kadhi, rotli, and sweets on steel plate",
    reason: "Trending in your area",
    price: 180,
    rating: 4.8,
    discount: "Try something new!"
  }];


  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'provider':return 'BuildingStorefrontIcon';
      case 'meal':return 'SparklesIcon';
      case 'cuisine':return 'GlobeAltIcon';
      default:return 'StarIcon';
    }
  };

  const getRecommendationColor = (type: string) => {
    switch (type) {
      case 'provider':return 'text-primary bg-primary/10';
      case 'meal':return 'text-accent bg-accent/10';
      case 'cuisine':return 'text-secondary bg-secondary/10';
      default:return 'text-warning bg-warning/10';
    }
  };

  return (
    <div className={`bg-card rounded-xl p-6 shadow-warm border border-border ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="SparklesIcon" size={24} className="text-primary" />
          <h2 className="text-xl font-poppins font-semibold text-foreground">Recommended for You</h2>
        </div>
        <Link
          href="/tiffin-provider-marketplace"
          className="text-primary hover:text-primary/80 text-sm font-medium transition-warm">

          See All
        </Link>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec) =>
        <div key={rec.id} className="flex items-center space-x-4 p-4 bg-background rounded-lg border border-border hover:shadow-warm transition-warm cursor-pointer">
            <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <AppImage
              src={rec.image}
              alt={rec.alt}
              className="w-full h-full object-cover" />

              <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${getRecommendationColor(rec.type)}`}>
                <Icon name={getRecommendationIcon(rec.type) as any} size={12} />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <h3 className="font-semibold text-foreground">{rec.title}</h3>
                  <p className="text-sm text-muted-foreground">{rec.subtitle}</p>
                </div>
                {rec.price &&
              <span className="font-semibold text-primary">₹{rec.price}</span>
              }
              </div>
              
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">
                  {rec.reason}
                </span>
                {rec.discount &&
              <span className="text-xs px-2 py-1 bg-success/10 text-success rounded-full">
                    {rec.discount}
                  </span>
              }
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  {rec.rating &&
                <div className="flex items-center">
                      <Icon name="StarIcon" size={12} className="text-warning mr-1" variant="solid" />
                      <span>{rec.rating}</span>
                    </div>
                }
                  {rec.deliveryTime &&
                <>
                      <span>•</span>
                      <span>{rec.deliveryTime}</span>
                    </>
                }
                </div>
                
                <button className="text-xs text-primary hover:text-primary/80 font-medium transition-warm">
                  {rec.type === 'provider' ? 'View Menu' : 'Order Now'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Recommendations update daily based on your preferences</span>
          <button className="text-primary hover:text-primary/80 font-medium transition-warm">
            Customize →
          </button>
        </div>
      </div>
    </div>);

};

export default PersonalizedRecommendations;