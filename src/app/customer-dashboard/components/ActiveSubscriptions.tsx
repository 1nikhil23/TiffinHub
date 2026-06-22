import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Subscription {
  id: string;
  providerName: string;
  providerImage: string;
  providerAlt: string;
  mealType: string;
  frequency: string;
  nextDelivery: string;
  price: number;
  status: 'active' | 'paused' | 'ending';
  cuisine: string;
  rating: number;
}

interface ActiveSubscriptionsProps {
  className?: string;
}

const ActiveSubscriptions = ({ className = '' }: ActiveSubscriptionsProps) => {
  const subscriptions: Subscription[] = [
  {
    id: "sub_001",
    providerName: "Amma's Kitchen",
    providerImage: "https://images.unsplash.com/photo-1724258570436-9aed2eddd203",
    providerAlt: "Traditional South Indian kitchen with brass utensils and banana leaves",
    mealType: "Lunch",
    frequency: "Daily",
    nextDelivery: "Today, 12:30 PM",
    price: 120,
    status: "active",
    cuisine: "South Indian",
    rating: 4.8
  },
  {
    id: "sub_002",
    providerName: "Punjabi Tadka",
    providerImage: "https://images.unsplash.com/photo-1574934861632-463639dfdfc1",
    providerAlt: "Colorful Punjabi thali with rotis, dal, and vegetables on wooden table",
    mealType: "Dinner",
    frequency: "5 days/week",
    nextDelivery: "Tomorrow, 7:00 PM",
    price: 150,
    status: "active",
    cuisine: "North Indian",
    rating: 4.6
  },
  {
    id: "sub_003",
    providerName: "Ghar Jaisa Khana",
    providerImage: "https://images.unsplash.com/photo-1682566663308-db19d61de0c3",
    providerAlt: "Homestyle Indian meal with rice, dal, sabzi, and roti in steel containers",
    mealType: "Lunch",
    frequency: "Weekends",
    nextDelivery: "Saturday, 1:00 PM",
    price: 180,
    status: "paused",
    cuisine: "Home Style",
    rating: 4.9
  }];


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':return 'text-success bg-success/10';
      case 'paused':return 'text-warning bg-warning/10';
      case 'ending':return 'text-error bg-error/10';
      default:return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':return 'Active';
      case 'paused':return 'Paused';
      case 'ending':return 'Ending Soon';
      default:return status;
    }
  };

  return (
    <div className={`bg-card rounded-xl p-6 shadow-warm border border-border ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-poppins font-semibold text-foreground">Active Subscriptions</h2>
        <Link
          href="/menu-subscription-hub"
          className="text-primary hover:text-primary/80 text-sm font-medium transition-warm">

          Manage All
        </Link>
      </div>

      <div className="space-y-4">
        {subscriptions.map((subscription) =>
        <div key={subscription.id} className="flex items-center space-x-4 p-4 bg-background rounded-lg border border-border hover:shadow-warm transition-warm">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <AppImage
              src={subscription.providerImage}
              alt={subscription.providerAlt}
              className="w-full h-full object-cover" />

            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-foreground truncate">{subscription.providerName}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(subscription.status)}`}>
                  {getStatusText(subscription.status)}
                </span>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                <span>{subscription.mealType}</span>
                <span>•</span>
                <span>{subscription.frequency}</span>
                <span>•</span>
                <span>{subscription.cuisine}</span>
                <div className="flex items-center">
                  <Icon name="StarIcon" size={14} className="text-warning mr-1" variant="solid" />
                  <span>{subscription.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm">
                  <Icon name="ClockIcon" size={16} className="text-muted-foreground" />
                  <span className="text-foreground">{subscription.nextDelivery}</span>
                </div>
                <span className="font-semibold text-primary">₹{subscription.price}/meal</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-warm">
                <Icon name="PencilIcon" size={16} />
              </button>
              <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-warm">
                <Icon name="EllipsisVerticalIcon" size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <Link
          href="/menu-subscription-hub"
          className="flex items-center justify-center w-full py-3 bg-primary/10 hover:bg-primary/20 text-primary font-medium rounded-lg transition-warm">

          <Icon name="PlusIcon" size={20} className="mr-2" />
          Add New Subscription
        </Link>
      </div>
    </div>);

};

export default ActiveSubscriptions;