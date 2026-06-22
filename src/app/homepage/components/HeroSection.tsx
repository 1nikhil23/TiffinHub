'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface RegionalSpecialty {
  id: number;
  region: string;
  dish: string;
  description: string;
  image: string;
  alt: string;
  price: string;
}

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const regionalSpecialties: RegionalSpecialty[] = [
  {
    id: 1,
    region: 'Maharashtra',
    dish: 'Authentic Maharashtrian Thali',
    description: 'Traditional home-style dal, bhaji, and fresh rotis made with love',
    image: "https://images.unsplash.com/photo-1532421848714-6500b62673f8",
    alt: 'Traditional Maharashtrian thali with dal, vegetables, rotis and rice arranged on banana leaf',
    price: '₹120'
  },
  {
    id: 2,
    region: 'Punjab',
    dish: 'Punjabi Ghar Ka Khana',
    description: 'Butter-rich dal makhani, fresh naan, and seasonal vegetables',
    image: "https://images.unsplash.com/photo-1719978632014-2bb2a115d2bf",
    alt: 'Punjabi meal with dal makhani, naan bread, and mixed vegetables in traditional brass bowls',
    price: '₹150'
  },
  {
    id: 3,
    region: 'Tamil Nadu',
    dish: 'South Indian Comfort Meals',
    description: 'Sambar, rasam, curd rice with traditional accompaniments',
    image: "https://images.unsplash.com/photo-1724258570436-9aed2eddd203",
    alt: 'South Indian banana leaf meal with sambar, rasam, vegetables and rice served traditionally',
    price: '₹100'
  }];


  useEffect(() => {
    if (!isHydrated) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % regionalSpecialties.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isHydrated, regionalSpecialties.length]);

  if (!isHydrated) {
    return (
      <section className="relative bg-gradient-to-br from-background via-card to-muted min-h-[600px] flex items-center">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold text-foreground leading-tight">
                    Ghar Jaisa Khana,<br />
                    <span className="text-primary">Har Din</span>
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-xl">
                    Discover authentic regional cuisines from verified home chefs across India. 
                    Fresh, healthy, and made with love - just like home.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>);

  }

  const currentSpecialty = regionalSpecialties[currentSlide];

  return (
    <section className="relative bg-gradient-to-br from-background via-card to-muted min-h-[600px] flex items-center overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  <Icon name="SparklesIcon" size={16} className="mr-2" />
                  Featured from {currentSpecialty.region}
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold text-foreground leading-tight">
                  Ghar Jaisa Khana,<br />
                  <span className="text-primary">Har Din</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Discover authentic regional cuisines from verified home chefs across India. 
                  Fresh, healthy, and made with love - just like home.
                </p>
              </div>

              {/* Featured Dish */}
              <div className="bg-white p-6 rounded-xl shadow-warm border border-border">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-poppins font-semibold text-foreground">{currentSpecialty.dish}</h3>
                  <span className="text-xl font-bold text-primary">{currentSpecialty.price}</span>
                </div>
                <p className="text-muted-foreground mb-4">{currentSpecialty.description}</p>
                <Link
                  href="/menu-subscription-hub"
                  className="inline-flex items-center px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-warm">

                  Order Now
                  <Icon name="ArrowRightIcon" size={16} className="ml-2" />
                </Link>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/tiffin-provider-marketplace"
                  className="inline-flex items-center justify-center px-8 py-4 bg-cta hover:bg-cta/90 text-white font-poppins font-semibold rounded-lg transition-warm shadow-warm hover:shadow-brand">

                  Explore Providers
                  <Icon name="ArrowRightIcon" size={20} className="ml-2" />
                </Link>
                <Link
                  href="/menu-subscription-hub"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white font-poppins font-semibold rounded-lg transition-warm">

                  Start Subscription
                </Link>
              </div>
            </div>

            {/* Image Carousel */}
            <div className="relative">
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-brand">
                <AppImage
                  src={currentSpecialty.image}
                  alt={currentSpecialty.alt}
                  className="w-full h-full object-cover" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-poppins font-semibold text-xl mb-1">{currentSpecialty.dish}</h3>
                  <p className="text-sm opacity-90">{currentSpecialty.description}</p>
                </div>
              </div>

              {/* Slide Indicators */}
              <div className="flex justify-center mt-4 space-x-2">
                {regionalSpecialties.map((_, index) =>
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-warm ${
                  index === currentSlide ? 'bg-primary' : 'bg-muted-foreground/30'}`
                  } />

                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;