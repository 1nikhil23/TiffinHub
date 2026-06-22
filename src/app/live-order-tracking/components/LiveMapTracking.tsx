'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface LiveMapTrackingProps {
  deliveryPartnerLocation: {
    lat: number;
    lng: number;
  };
  customerLocation: {
    lat: number;
    lng: number;
  };
  estimatedArrival: string;
}

const LiveMapTracking = ({ deliveryPartnerLocation, customerLocation, estimatedArrival }: LiveMapTrackingProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded mb-4 w-1/3"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  const handleMapError = () => {
    setMapError(true);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-poppins font-semibold text-foreground">Live Tracking</h3>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="ClockIcon" size={16} />
          <span>ETA: {estimatedArrival}</span>
        </div>
      </div>
      
      <div className="relative h-64 rounded-lg overflow-hidden border border-border">
        {!mapError ? (
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Live Delivery Tracking Map"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${deliveryPartnerLocation.lat},${deliveryPartnerLocation.lng}&z=15&output=embed`}
            onError={handleMapError}
            className="w-full h-full"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <div className="text-center">
              <Icon name="MapIcon" size={48} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Map temporarily unavailable</p>
              <p className="text-xs text-muted-foreground mt-1">Tracking continues in background</p>
            </div>
          </div>
        )}
        
        {/* Live indicator */}
        <div className="absolute top-3 left-3 flex items-center space-x-2 bg-success/90 text-white px-3 py-1 rounded-full text-xs font-medium">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span>LIVE</span>
        </div>
        
        {/* Distance info */}
        <div className="absolute bottom-3 right-3 bg-card/90 backdrop-blur-sm border border-border px-3 py-2 rounded-lg">
          <div className="flex items-center space-x-2 text-xs">
            <Icon name="MapPinIcon" size={14} className="text-primary" />
            <span className="text-foreground font-medium">2.3 km away</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span className="text-muted-foreground">Delivery Partner</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-success rounded-full"></div>
          <span className="text-muted-foreground">Your Location</span>
        </div>
      </div>
    </div>
  );
};

export default LiveMapTracking;