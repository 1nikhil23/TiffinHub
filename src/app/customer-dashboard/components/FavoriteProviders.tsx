import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Provider {
  id: string;
  name: string;
  image: string;
  alt: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  minOrder: number;
  isAvailable: boolean;
  speciality: string;
  totalOrders: number;
}

interface FavoriteProvidersProps {
  className?: string;
}

const FavoriteProviders = ({ className = '' }: FavoriteProvidersProps) => {
  const providers: Provider[] = [
  {
    id: "prov_001",
    name: "Amma's Kitchen",
    image: "https://images.unsplash.com/photo-1724258570436-9aed2eddd203",
    alt: "Traditional South Indian kitchen with brass utensils and banana leaves",
    cuisine: "South Indian",
    rating: 4.8,
    deliveryTime: "25-30 mins",
    minOrder: 100,
    isAvailable: true,
    speciality: "Authentic Tamil Meals",
    totalOrders: 45
  },
  {
    id: "prov_002",
    name: "Punjabi Tadka",
    image: "https://images.unsplash.com/photo-1574934861632-463639dfdfc1",
    alt: "Colorful Punjabi thali with rotis, dal, and vegetables on wooden table",
    cuisine: "North Indian",
    rating: 4.6,
    deliveryTime: "30-35 mins",
    minOrder: 120,
    isAvailable: true,
    speciality: "Butter Chicken & Naan",
    totalOrders: 32
  },
  {
    id: "prov_003",
    name: "Ghar Jaisa Khana",
    image: "https://images.unsplash.com/photo-1682566663308-db19d61de0c3",
    alt: "Homestyle Indian meal with rice, dal, sabzi, and roti in steel containers",
    cuisine: "Home Style",
    rating: 4.9,
    deliveryTime: "20-25 mins",
    minOrder: 80,
    isAvailable: false,
    speciality: "Mom's Recipe Thali",
    totalOrders: 67
  },
  {
    id: "prov_004",
    name: "Mumbai Street Food",
    image: "https://images.unsplash.com/photo-1711020383088-344cf1fd61db",
    alt: "Colorful Mumbai street food platter with pav bhaji, vada pav, and chutneys",
    cuisine: "Street Food",
    rating: 4.4,
    deliveryTime: "15-20 mins",
    minOrder: 60,
    isAvailable: true,
    speciality: "Pav Bhaji & Vada Pav",
    totalOrders: 28
  }];


  return (
    <div className={`bg-card rounded-xl p-6 shadow-warm border border-border ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-poppins font-semibold text-foreground">Favorite Providers</h2>
        <Link
          href="/tiffin-provider-marketplace"
          className="text-primary hover:text-primary/80 text-sm font-medium transition-warm">

          Discover More
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {providers.map((provider) =>
        <div key={provider.id} className="relative bg-background rounded-lg border border-border overflow-hidden hover:shadow-warm transition-warm">
            {!provider.isAvailable &&
          <div className="absolute inset-0 bg-black/50 z-10 flex items-center justify-center">
                <span className="bg-error text-white px-3 py-1 rounded-full text-sm font-medium">
                  Currently Closed
                </span>
              </div>
          }
            
            <div className="relative h-32 overflow-hidden">
              <AppImage
              src={provider.image}
              alt={provider.alt}
              className="w-full h-full object-cover" />

              <div className="absolute top-2 right-2">
                <button className="w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-warm transition-warm">
                  <Icon name="HeartIcon" size={16} className="text-error" variant="solid" />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-foreground">{provider.name}</h3>
                  <p className="text-sm text-muted-foreground">{provider.speciality}</p>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="StarIcon" size={14} className="text-warning" variant="solid" />
                  <span className="text-sm font-medium text-foreground">{provider.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                <span>{provider.cuisine}</span>
                <span>•</span>
                <span>{provider.deliveryTime}</span>
                <span>•</span>
                <span>Min ₹{provider.minOrder}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  {provider.totalOrders} orders from you
                </div>
                <div className="flex items-center space-x-2">
                  <button
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-warm ${
                  provider.isAvailable ?
                  'bg-primary text-white hover:bg-primary/90' : 'bg-muted text-muted-foreground cursor-not-allowed'}`
                  }
                  disabled={!provider.isAvailable}>

                    Order Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Want to discover new flavors?</span>
          <Link
            href="/tiffin-provider-marketplace"
            className="text-primary hover:text-primary/80 font-medium transition-warm">

            Explore Providers →
          </Link>
        </div>
      </div>
    </div>);

};

export default FavoriteProviders;