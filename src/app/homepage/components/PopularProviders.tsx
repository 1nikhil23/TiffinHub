import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Provider {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  orders: number;
  image: string;
  alt: string;
  location: string;
  price: string;
  verified: boolean;
}

const PopularProviders = () => {
  const providers: Provider[] = [
  {
    id: 1,
    name: 'Sunita\'s Kitchen',
    specialty: 'Gujarati Home Style',
    rating: 4.9,
    orders: 2500,
    image: "https://images.unsplash.com/photo-1707215322136-3778b5fc7e3a",
    alt: 'Middle-aged Indian woman in traditional saree smiling while cooking in modern kitchen',
    location: 'Ahmedabad',
    price: '₹80-120',
    verified: true
  },
  {
    id: 2,
    name: 'Mama\'s Punjabi Rasoi',
    specialty: 'Authentic Punjabi',
    rating: 4.8,
    orders: 3200,
    image: "https://images.unsplash.com/photo-1515175620159-0634b62d32f8",
    alt: 'Elderly Punjabi woman in colorful dupatta preparing traditional food in home kitchen',
    location: 'Delhi',
    price: '₹100-150',
    verified: true
  },
  {
    id: 3,
    name: 'Amma\'s South Kitchen',
    specialty: 'Traditional Tamil Meals',
    rating: 4.9,
    orders: 1800,
    image: "https://images.unsplash.com/photo-1640244965051-cab4feeaefa4",
    alt: 'South Indian woman in silk saree arranging traditional meal on banana leaf',
    location: 'Chennai',
    price: '₹70-100',
    verified: true
  },
  {
    id: 4,
    name: 'Aai\'s Maharashtrian Tiffin',
    specialty: 'Marathi Ghar Ka Khana',
    rating: 4.7,
    orders: 2100,
    image: "https://images.unsplash.com/photo-1710967355346-ae5ce0e35991",
    alt: 'Maharashtrian woman in traditional nauvari saree serving homemade food with smile',
    location: 'Mumbai',
    price: '₹90-130',
    verified: true
  }];


  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-poppins font-bold text-foreground mb-2">
              Popular Tiffin Providers
            </h2>
            <p className="text-muted-foreground">
              Discover the most loved home chefs in your area
            </p>
          </div>
          <Link
            href="/tiffin-provider-marketplace"
            className="hidden sm:inline-flex items-center px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-warm">

            View All
            <Icon name="ArrowRightIcon" size={16} className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {providers.map((provider) =>
          <div
            key={provider.id}
            className="bg-white rounded-xl shadow-warm hover:shadow-brand transition-warm border border-border overflow-hidden">

              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={provider.image}
                alt={provider.alt}
                className="w-full h-full object-cover" />

                {provider.verified &&
              <div className="absolute top-3 right-3 bg-accent text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Icon name="CheckBadgeIcon" size={14} className="mr-1" />
                    Verified
                  </div>
              }
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-poppins font-semibold text-foreground">{provider.name}</h3>
                  <div className="flex items-center">
                    <Icon name="StarIcon" size={16} className="text-yellow-500 mr-1" />
                    <span className="text-sm font-medium text-foreground">{provider.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-2">{provider.specialty}</p>
                
                <div className="flex items-center text-xs text-muted-foreground mb-3">
                  <Icon name="MapPinIcon" size={14} className="mr-1" />
                  <span className="mr-3">{provider.location}</span>
                  <Icon name="ShoppingBagIcon" size={14} className="mr-1" />
                  <span>{provider.orders}+ orders</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{provider.price}</span>
                  <Link
                  href="/menu-subscription-hub"
                  className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg transition-warm">

                    Order Now
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link
            href="/tiffin-provider-marketplace"
            className="inline-flex items-center px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-warm">

            View All Providers
            <Icon name="ArrowRightIcon" size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>);

};

export default PopularProviders;