'use client';

import React, { useState, useEffect } from 'react';
import FilterSidebar from './FilterSidebar';
import ProviderCard from './ProviderCard';
import SearchBar from './SearchBar';
import SortDropdown from './SortDropdown';
import MarketplaceStats from './MarketplaceStats';
import FeaturedProviders from './FeaturedProviders';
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

interface FeaturedProvider {
  id: string;
  name: string;
  image: string;
  alt: string;
  specialty: string;
  rating: number;
  badge: string;
}

const MarketplaceInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const [filteredProviders, setFilteredProviders] = useState<Provider[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockProviders: Provider[] = [
  {
    id: '1',
    name: 'Meera\'s Kitchen',
    image: "https://images.unsplash.com/photo-1651959653830-5c8cb576e134",
    alt: 'Traditional Indian kitchen with brass utensils and spices arranged on wooden counter',
    rating: 4.8,
    reviewCount: 324,
    cuisineTypes: ['North Indian', 'Punjabi', 'Vegetarian'],
    specialties: ['Dal Makhani', 'Butter Chicken', 'Fresh Rotis'],
    preparationTime: '45-60 min',
    minimumOrder: 150,
    deliveryZones: ['Connaught Place', 'Khan Market', 'India Gate'],
    isVerified: true,
    isLive: true,
    priceRange: '₹₹',
    description: 'Authentic North Indian home-style cooking with 15 years of experience. Specializing in traditional Punjabi flavors with fresh ingredients.',
    kitchenCertification: 'FSSAI Grade A+',
    experienceYears: 15,
    satisfactionScore: 96
  },
  {
    id: '2',
    name: 'South Spice Corner',
    image: "https://images.unsplash.com/photo-1733559983778-76b5572718a6",
    alt: 'South Indian chef preparing dosa batter in traditional kitchen with banana leaves',
    rating: 4.7,
    reviewCount: 256,
    cuisineTypes: ['South Indian', 'Tamil', 'Vegetarian'],
    specialties: ['Sambar', 'Coconut Chutney', 'Crispy Dosas'],
    preparationTime: '30-45 min',
    minimumOrder: 120,
    deliveryZones: ['Lajpat Nagar', 'CR Park', 'Kalkaji'],
    isVerified: true,
    isLive: false,
    priceRange: '₹',
    description: 'Traditional South Indian cuisine prepared with authentic spices and coconut oil. Family recipes passed down through generations.',
    kitchenCertification: 'FSSAI Grade A',
    experienceYears: 12,
    satisfactionScore: 94
  },
  {
    id: '3',
    name: 'Bengali Delights',
    image: "https://images.unsplash.com/photo-1707760509752-71ac85ba8b68",
    alt: 'Bengali woman in traditional sari cooking fish curry in clay pot with mustard oil',
    rating: 4.6,
    reviewCount: 189,
    cuisineTypes: ['Bengali', 'Fish Curry', 'Sweets'],
    specialties: ['Fish Curry', 'Rice', 'Mishti Doi'],
    preparationTime: '50-70 min',
    minimumOrder: 180,
    deliveryZones: ['Salt Lake', 'Park Street', 'Ballygunge'],
    isVerified: true,
    isLive: true,
    priceRange: '₹₹',
    description: 'Authentic Bengali cuisine with fresh fish and traditional cooking methods. Known for the perfect balance of sweet and savory flavors.',
    kitchenCertification: 'FSSAI Grade A+',
    experienceYears: 18,
    satisfactionScore: 92
  },
  {
    id: '4',
    name: 'Gujarati Thali House',
    image: "https://images.unsplash.com/photo-1718363617454-b3780bf1c320",
    alt: 'Colorful Gujarati thali with multiple small bowls containing various vegetarian dishes',
    rating: 4.9,
    reviewCount: 412,
    cuisineTypes: ['Gujarati', 'Vegetarian', 'Jain'],
    specialties: ['Complete Thali', 'Dhokla', 'Khichdi'],
    preparationTime: '40-55 min',
    minimumOrder: 200,
    deliveryZones: ['Karol Bagh', 'Rajouri Garden', 'Janakpuri'],
    isVerified: true,
    isLive: true,
    priceRange: '₹₹₹',
    description: 'Complete Gujarati thali experience with unlimited servings. Pure vegetarian kitchen with Jain food options available.',
    kitchenCertification: 'FSSAI Grade A+',
    experienceYears: 20,
    satisfactionScore: 98
  },
  {
    id: '5',
    name: 'Maharashtrian Flavors',
    image: "https://images.unsplash.com/photo-1597672420378-412c7744ee9d",
    alt: 'Traditional Maharashtrian kitchen with clay pots and fresh vegetables on wooden table',
    rating: 4.5,
    reviewCount: 167,
    cuisineTypes: ['Maharashtrian', 'Vegetarian', 'Vegan'],
    specialties: ['Bhakri', 'Zunka', 'Pithla'],
    preparationTime: '35-50 min',
    minimumOrder: 140,
    deliveryZones: ['Dadar', 'Prabhadevi', 'Worli'],
    isVerified: true,
    isLive: false,
    priceRange: '₹',
    description: 'Rustic Maharashtrian home cooking with organic ingredients. Specializing in traditional village-style preparations.',
    kitchenCertification: 'FSSAI Grade A',
    experienceYears: 10,
    satisfactionScore: 90
  },
  {
    id: '6',
    name: 'Rajasthani Royal Kitchen',
    image: "https://images.unsplash.com/photo-1532666661413-871a4227e256",
    alt: 'Ornate Rajasthani kitchen with copper vessels and colorful spices in traditional setting',
    rating: 4.7,
    reviewCount: 298,
    cuisineTypes: ['Rajasthani', 'Royal', 'Vegetarian'],
    specialties: ['Dal Baati', 'Churma', 'Gatte ki Sabzi'],
    preparationTime: '60-75 min',
    minimumOrder: 250,
    deliveryZones: ['Jaipur City', 'Civil Lines', 'Malviya Nagar'],
    isVerified: true,
    isLive: true,
    priceRange: '₹₹₹',
    description: 'Royal Rajasthani cuisine prepared with traditional recipes from the palaces. Rich flavors and authentic cooking techniques.',
    kitchenCertification: 'FSSAI Grade A+',
    experienceYears: 25,
    satisfactionScore: 95
  }];


  const featuredProviders: FeaturedProvider[] = [
  {
    id: '1',
    name: 'Meera\'s Kitchen',
    image: "https://images.unsplash.com/photo-1622182473147-579eab905ef9",
    alt: 'Smiling middle-aged Indian woman in traditional kitchen apron holding wooden spoon',
    specialty: 'North Indian',
    rating: 4.8,
    badge: 'Top Rated'
  },
  {
    id: '4',
    name: 'Gujarati Thali House',
    image: "https://images.unsplash.com/photo-1640583818579-740430212d27",
    alt: 'Elderly Gujarati man with white beard wearing traditional white kurta in kitchen',
    specialty: 'Gujarati Thali',
    rating: 4.9,
    badge: 'Most Popular'
  },
  {
    id: '6',
    name: 'Rajasthani Royal Kitchen',
    image: "https://images.unsplash.com/photo-1565556250012-df4770229a80",
    alt: 'Young Indian woman in colorful Rajasthani dress smiling while cooking traditional food',
    specialty: 'Royal Cuisine',
    rating: 4.7,
    badge: 'Heritage Chef'
  },
  {
    id: '2',
    name: 'South Spice Corner',
    image: "https://images.unsplash.com/photo-1652317002788-fbea05ab207b",
    alt: 'South Indian chef in white uniform preparing traditional dishes with fresh curry leaves',
    specialty: 'South Indian',
    rating: 4.7,
    badge: 'Authentic'
  }];


  const filterOptions = {
    cuisineTypes: ['North Indian', 'South Indian', 'Bengali', 'Gujarati', 'Maharashtrian', 'Rajasthani', 'Punjabi', 'Tamil'],
    dietaryRestrictions: ['Vegetarian', 'Vegan', 'Jain', 'Gluten-Free', 'Dairy-Free', 'Organic'],
    priceRanges: ['₹ (Under ₹150)', '₹₹ (₹150-₹250)', '₹₹₹ (Above ₹250)'],
    deliveryZones: ['Connaught Place', 'Khan Market', 'Lajpat Nagar', 'Karol Bagh', 'Salt Lake', 'Dadar'],
    ratings: [4.5, 4.0, 3.5, 3.0]
  };

  const marketplaceStats = {
    totalProviders: 1247,
    activeOrders: 3456,
    citiesCovered: 28,
    customerSatisfaction: 94
  };

  useEffect(() => {
    if (isHydrated) {
      let filtered = [...mockProviders];

      // Apply search filter
      if (searchQuery) {
        filtered = filtered.filter((provider) =>
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.cuisineTypes.some((cuisine) =>
        cuisine.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        provider.specialties.some((specialty) =>
        specialty.toLowerCase().includes(searchQuery.toLowerCase())
        )
        );
      }

      // Apply other filters
      Object.keys(activeFilters).forEach((filterKey) => {
        if (activeFilters[filterKey] && activeFilters[filterKey].length > 0) {
          switch (filterKey) {
            case 'cuisineTypes':
              filtered = filtered.filter((provider) =>
              provider.cuisineTypes.some((cuisine) =>
              activeFilters[filterKey].includes(cuisine)
              )
              );
              break;
            case 'ratings':
              filtered = filtered.filter((provider) =>
              activeFilters[filterKey].some((rating: number) => provider.rating >= rating)
              );
              break;
            case 'priceRanges':
              filtered = filtered.filter((provider) =>
              activeFilters[filterKey].some((range: string) => {
                if (range.includes('Under ₹150') && provider.minimumOrder < 150) return true;
                if (range.includes('₹150-₹250') && provider.minimumOrder >= 150 && provider.minimumOrder <= 250) return true;
                if (range.includes('Above ₹250') && provider.minimumOrder > 250) return true;
                return false;
              })
              );
              break;
            case 'deliveryZones':
              filtered = filtered.filter((provider) =>
              provider.deliveryZones.some((zone) =>
              activeFilters[filterKey].includes(zone)
              )
              );
              break;
          }
        }
      });

      // Apply sorting
      filtered.sort((a, b) => {
        switch (sortBy) {
          case 'rating':
            return b.rating - a.rating;
          case 'reviews':
            return b.reviewCount - a.reviewCount;
          case 'price-low':
            return a.minimumOrder - b.minimumOrder;
          case 'price-high':
            return b.minimumOrder - a.minimumOrder;
          case 'newest':
            return b.experienceYears - a.experienceYears;
          default:
            return b.rating - a.rating;
        }
      });

      setFilteredProviders(filtered);
    }
  }, [isHydrated, searchQuery, activeFilters, sortBy]);

  const handleFilterChange = (filterType: string, value: string | number) => {
    if (filterType === 'clear') {
      setActiveFilters({});
      return;
    }

    setActiveFilters((prev) => {
      const newFilters = { ...prev };

      if (!newFilters[filterType]) {
        newFilters[filterType] = [];
      }

      const index = newFilters[filterType].indexOf(value);
      if (index > -1) {
        newFilters[filterType] = newFilters[filterType].filter((item: any) => item !== value);
      } else {
        newFilters[filterType] = [...newFilters[filterType], value];
      }

      if (newFilters[filterType].length === 0) {
        delete newFilters[filterType];
      }

      return newFilters;
    });
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse space-y-6">
          <div className="h-32 bg-muted rounded-lg"></div>
          <div className="h-64 bg-muted rounded-lg"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="h-96 bg-muted rounded-lg"></div>
            <div className="lg:col-span-2 space-y-4">
              {[...Array(3)].map((_, i) =>
              <div key={i} className="h-48 bg-muted rounded-lg"></div>
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="space-y-8">
      {/* Marketplace Stats */}
      <MarketplaceStats {...marketplaceStats} />

      {/* Featured Providers */}
      <FeaturedProviders providers={featuredProviders} />

      {/* Search and Sort */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <SearchBar onSearch={setSearchQuery} />
        </div>
        <SortDropdown onSortChange={setSortBy} currentSort={sortBy} />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filter Sidebar */}
        <div className="lg:col-span-1">
          <FilterSidebar
            filters={filterOptions}
            onFilterChange={handleFilterChange}
            activeFilters={activeFilters} />

        </div>

        {/* Provider Grid */}
        <div className="lg:col-span-3">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-poppins font-semibold text-foreground">
                {filteredProviders.length} Providers Found
              </h2>
              {searchQuery &&
              <p className="text-sm text-muted-foreground mt-1">
                  Results for "{searchQuery}"
                </p>
              }
            </div>
            
            {/* Active Filters */}
            {Object.keys(activeFilters).length > 0 &&
            <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Active filters:</span>
                <button
                onClick={() => handleFilterChange('clear', 'all')}
                className="text-sm text-primary hover:text-primary/80 font-medium">

                  Clear all
                </button>
              </div>
            }
          </div>

          {/* Provider Cards */}
          {filteredProviders.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProviders.map((provider) =>
            <ProviderCard key={provider.id} provider={provider} />
            )}
            </div> :

          <div className="text-center py-12">
              <Icon name="MagnifyingGlassIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No providers found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or filters
              </p>
              <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilters({});
              }}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">

                Clear all filters
              </button>
            </div>
          }
        </div>
      </div>
    </div>);

};

export default MarketplaceInteractive;