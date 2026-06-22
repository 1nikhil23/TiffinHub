'use client';

import React, { useState, useEffect } from 'react';
import OrderStatusCard from './OrderStatusCard';
import TrackingSteps from './TrackingSteps';
import DeliveryPartnerCard from './DeliveryPartnerCard';
import OrderDetailsCard from './OrderDetailsCard';
import LiveMapTracking from './LiveMapTracking';
import OrderActions from './OrderActions';

interface TrackingStep {
  id: number;
  title: string;
  description: string;
  time: string;
  status: 'completed' | 'current' | 'pending';
  icon: string;
}

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
  alt: string;
}

interface OrderDetails {
  id: string;
  providerName: string;
  providerImage: string;
  providerAlt: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryAddress: string;
  orderTime: string;
}

interface DeliveryPartner {
  id: string;
  name: string;
  photo: string;
  rating: number;
  phone: string;
  vehicleNumber: string;
  vehicleType: string;
}

const LiveOrderTrackingInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    setIsHydrated(true);
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Mock data
  const mockOrder: OrderDetails = {
    id: "TH2024111401",
    providerName: "Amma's Kitchen",
    providerImage: "https://images.unsplash.com/photo-1703606032964-3b4026de4cd6",
    providerAlt: "Smiling middle-aged Indian woman in traditional saree standing in modern kitchen",
    items: [
    {
      id: "1",
      name: "South Indian Thali",
      quantity: 1,
      price: 180,
      image: "https://images.unsplash.com/photo-1625398407796-82650a8c135f",
      alt: "Traditional South Indian thali with rice, sambar, rasam, vegetables and papad on banana leaf"
    },
    {
      id: "2",
      name: "Curd Rice",
      quantity: 1,
      price: 80,
      image: "https://images.unsplash.com/photo-1733266825240-cdb431f423b8",
      alt: "Bowl of creamy curd rice garnished with curry leaves and mustard seeds"
    }],

    subtotal: 260,
    deliveryFee: 25,
    total: 285,
    deliveryAddress: "Flat 304, Sunrise Apartments, MG Road, Bangalore - 560001",
    orderTime: isHydrated ? currentTime : "12:30 PM"
  };

  const mockDeliveryPartner: DeliveryPartner = {
    id: "DP001",
    name: "Rajesh Kumar",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
    phone: "+91 98765 43210",
    vehicleNumber: "KA 03 MN 1234",
    vehicleType: "Bike"
  };

  const mockTrackingSteps: TrackingStep[] = [
  {
    id: 1,
    title: "Order Confirmed",
    description: "Your order has been confirmed by Amma's Kitchen",
    time: "12:30 PM",
    status: "completed",
    icon: "CheckCircleIcon"
  },
  {
    id: 2,
    title: "Preparing Your Meal",
    description: "Fresh ingredients being cooked with love",
    time: "12:35 PM",
    status: "completed",
    icon: "FireIcon"
  },
  {
    id: 3,
    title: "Ready for Pickup",
    description: "Your delicious meal is packed and ready",
    time: "1:15 PM",
    status: "completed",
    icon: "GiftIcon"
  },
  {
    id: 4,
    title: "Out for Delivery",
    description: "Rajesh is on the way with your order",
    time: "1:25 PM",
    status: "current",
    icon: "TruckIcon"
  },
  {
    id: 5,
    title: "Delivered",
    description: "Enjoy your meal!",
    time: "",
    status: "pending",
    icon: "HomeIcon"
  }];


  const handleCall = () => {
    if (isHydrated && typeof window !== 'undefined') {
      window.open(`tel:${mockDeliveryPartner.phone}`, '_self');
    }
  };

  const handleMessage = () => {
    console.log('Opening message interface...');
  };

  const handleReorder = () => {
    console.log('Reordering meal...');
  };

  const handleSupport = () => {
    console.log('Opening support...');
  };

  const handleRateOrder = () => {
    console.log('Opening rating interface...');
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-1/3"></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="h-32 bg-muted rounded-xl"></div>
                  <div className="h-64 bg-muted rounded-xl"></div>
                  <div className="h-64 bg-muted rounded-xl"></div>
                </div>
                <div className="space-y-6">
                  <div className="h-48 bg-muted rounded-xl"></div>
                  <div className="h-64 bg-muted rounded-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-poppins font-bold text-foreground mb-2">
              Track Your Order
            </h1>
            <p className="text-muted-foreground">
              Real-time updates on your delicious meal delivery
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Status */}
              <OrderStatusCard
                orderId={mockOrder.id}
                status="Out for Delivery"
                estimatedTime="1:45 PM - 2:00 PM"
                currentStep={4}
                totalSteps={5} />


              {/* Live Map */}
              <LiveMapTracking
                deliveryPartnerLocation={{ lat: 12.9716, lng: 77.5946 }}
                customerLocation={{ lat: 12.9698, lng: 77.5986 }}
                estimatedArrival="15 mins" />


              {/* Tracking Steps */}
              <TrackingSteps steps={mockTrackingSteps} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Delivery Partner */}
              <DeliveryPartnerCard
                partner={mockDeliveryPartner}
                onCall={handleCall}
                onMessage={handleMessage} />


              {/* Order Details */}
              <OrderDetailsCard order={mockOrder} />

              {/* Order Actions */}
              <OrderActions
                orderId={mockOrder.id}
                canModify={true}
                onReorder={handleReorder}
                onSupport={handleSupport}
                onRateOrder={handleRateOrder} />

            </div>
          </div>
        </div>
      </div>
    </div>);

};

export default LiveOrderTrackingInteractive;