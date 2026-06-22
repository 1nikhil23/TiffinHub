'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Cuisine {
  id: number;
  region: string;
  description: string;
  image: string;
  alt: string;
  dishes: string[];
  providers: number;
}

const RegionalCuisines = () => {
  const [selectedCuisine, setSelectedCuisine] = useState(0);

  const cuisines: Cuisine[] = [
  {
    id: 1,
    region: 'North Indian',
    description: 'Rich, creamy curries with aromatic spices and fresh breads',
    image: "https://images.unsplash.com/photo-1574934861632-463639dfdfc1",
    alt: 'North Indian thali with butter chicken, naan bread, dal and basmati rice on traditional brass plates',
    dishes: ['Dal Makhani', 'Butter Chicken', 'Fresh Naan', 'Rajma Chawal'],
    providers: 450
  },
  {
    id: 2,
    region: 'South Indian',
    description: 'Light, healthy meals with coconut, curry leaves and tangy flavors',
    image: "https://images.unsplash.com/photo-1715860768502-2303a99f50a2",
    alt: 'South Indian banana leaf meal with sambar, rasam, coconut chutney and various vegetable curries',
    dishes: ['Sambar Rice', 'Rasam', 'Coconut Chutney', 'Vegetable Curry'],
    providers: 380
  },
  {
    id: 3,
    region: 'Gujarati',
    description: 'Sweet and savory vegetarian delights with unique flavor combinations',
    image: "https://images.unsplash.com/photo-1608128571925-87ae12a89eb4",
    alt: 'Gujarati thali with dhokla, khandvi, dal, vegetables and sweet dishes arranged on silver plate',
    dishes: ['Dhokla', 'Khandvi', 'Gujarati Dal', 'Rotli'],
    providers: 220
  },
  {
    id: 4,
    region: 'Bengali',
    description: 'Fish curries, rice dishes and sweet treats from East India',
    image: "https://images.unsplash.com/photo-1704728233642-7a03de4e1e19",
    alt: 'Bengali meal with fish curry, steamed rice, dal and traditional sweets on banana leaf',
    dishes: ['Fish Curry', 'Steamed Rice', 'Aloo Posto', 'Mishti Doi'],
    providers: 180
  }];


  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">
            Explore India's Rich Culinary Heritage
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From the spicy curries of the North to the coconut-rich dishes of the South, 
            discover authentic regional flavors made by local home chefs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Cuisine Tabs */}
          <div className="space-y-4">
            {cuisines.map((cuisine, index) =>
            <button
              key={cuisine.id}
              onClick={() => setSelectedCuisine(index)}
              className={`w-full text-left p-6 rounded-xl border transition-warm ${
              selectedCuisine === index ?
              'bg-white border-primary shadow-warm' :
              'bg-white/50 border-border hover:bg-white hover:shadow-warm'}`
              }>

                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-poppins font-semibold text-foreground">
                    {cuisine.region}
                  </h3>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Icon name="UserGroupIcon" size={16} className="mr-1" />
                    {cuisine.providers} providers
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">{cuisine.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cuisine.dishes.map((dish, dishIndex) =>
                <span
                  key={dishIndex}
                  className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">

                      {dish}
                    </span>
                )}
                </div>
              </button>
            )}
          </div>

          {/* Selected Cuisine Image */}
          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-brand">
              <AppImage
                src={cuisines[selectedCuisine].image}
                alt={cuisines[selectedCuisine].alt}
                className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-2xl font-poppins font-bold mb-2">
                  {cuisines[selectedCuisine].region} Cuisine
                </h3>
                <p className="text-sm opacity-90 mb-4">
                  {cuisines[selectedCuisine].description}
                </p>
                <Link
                  href="/tiffin-provider-marketplace"
                  className="inline-flex items-center px-4 py-2 bg-white text-foreground font-medium rounded-lg hover:bg-white/90 transition-warm">

                  Explore Providers
                  <Icon name="ArrowRightIcon" size={16} className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-brand border border-border">
              <div className="text-center">
                <div className="text-2xl font-poppins font-bold text-primary">
                  {cuisines[selectedCuisine].providers}+
                </div>
                <div className="text-sm text-muted-foreground">Verified Chefs</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default RegionalCuisines;