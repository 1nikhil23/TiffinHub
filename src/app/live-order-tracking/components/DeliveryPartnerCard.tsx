import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface DeliveryPartner {
  id: string;
  name: string;
  photo: string;
  rating: number;
  phone: string;
  vehicleNumber: string;
  vehicleType: string;
}

interface DeliveryPartnerCardProps {
  partner: DeliveryPartner;
  onCall: () => void;
  onMessage: () => void;
}

const DeliveryPartnerCard = ({ partner, onCall, onMessage }: DeliveryPartnerCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
      <h3 className="text-lg font-poppins font-semibold text-foreground mb-4">Your Delivery Partner</h3>
      
      <div className="flex items-center space-x-4 mb-4">
        <div className="relative">
          <AppImage
            src={partner.photo}
            alt={`Delivery partner ${partner.name} wearing delivery uniform and helmet`}
            className="w-16 h-16 rounded-full object-cover border-2 border-border"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-card flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
        
        <div className="flex-1">
          <h4 className="text-base font-medium text-foreground">{partner.name}</h4>
          <div className="flex items-center space-x-1 mt-1">
            <Icon name="StarIcon" size={14} className="text-warning fill-current" />
            <span className="text-sm text-muted-foreground">{partner.rating}</span>
          </div>
          <div className="flex items-center space-x-2 mt-1">
            <Icon name="TruckIcon" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{partner.vehicleType} • {partner.vehicleNumber}</span>
          </div>
        </div>
      </div>
      
      <div className="flex space-x-3">
        <button
          onClick={onCall}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-success hover:bg-success/90 text-white rounded-lg transition-warm"
        >
          <Icon name="PhoneIcon" size={16} />
          <span className="text-sm font-medium">Call</span>
        </button>
        
        <button
          onClick={onMessage}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-warm"
        >
          <Icon name="ChatBubbleLeftIcon" size={16} />
          <span className="text-sm font-medium">Message</span>
        </button>
      </div>
    </div>
  );
};

export default DeliveryPartnerCard;