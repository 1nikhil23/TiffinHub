import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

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

interface OrderDetailsCardProps {
  order: OrderDetails;
}

const OrderDetailsCard = ({ order }: OrderDetailsCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-poppins font-semibold text-foreground">Order Details</h3>
        <span className="text-sm text-muted-foreground">{order.orderTime}</span>
      </div>
      
      {/* Provider Info */}
      <div className="flex items-center space-x-3 mb-4 p-3 bg-muted/50 rounded-lg">
        <AppImage
          src={order.providerImage}
          alt={order.providerAlt}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h4 className="text-sm font-medium text-foreground">{order.providerName}</h4>
          <p className="text-xs text-muted-foreground">Tiffin Provider</p>
        </div>
      </div>
      
      {/* Order Items */}
      <div className="space-y-3 mb-4">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center space-x-3">
            <AppImage
              src={item.image}
              alt={item.alt}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h5 className="text-sm font-medium text-foreground">{item.name}</h5>
              <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
            </div>
            <span className="text-sm font-medium text-foreground">₹{item.price}</span>
          </div>
        ))}
      </div>
      
      {/* Delivery Address */}
      <div className="flex items-start space-x-3 mb-4 p-3 bg-muted/50 rounded-lg">
        <Icon name="MapPinIcon" size={16} className="text-muted-foreground mt-0.5" />
        <div>
          <p className="text-xs text-muted-foreground mb-1">Delivering to:</p>
          <p className="text-sm text-foreground">{order.deliveryAddress}</p>
        </div>
      </div>
      
      {/* Order Summary */}
      <div className="border-t border-border pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground">₹{order.subtotal}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Delivery Fee</span>
          <span className="text-foreground">₹{order.deliveryFee}</span>
        </div>
        <div className="flex justify-between text-base font-medium border-t border-border pt-2">
          <span className="text-foreground">Total</span>
          <span className="text-foreground">₹{order.total}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsCard;