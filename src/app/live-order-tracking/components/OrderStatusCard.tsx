import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface OrderStatusCardProps {
  orderId: string;
  status: string;
  estimatedTime: string;
  currentStep: number;
  totalSteps: number;
}

const OrderStatusCard = ({ orderId, status, estimatedTime, currentStep, totalSteps }: OrderStatusCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'preparing':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'ready for pickup':
        return 'text-accent bg-accent/10 border-accent/20';
      case 'picked up':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'out for delivery':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'delivered':
        return 'text-success bg-success/10 border-success/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-poppins font-semibold text-foreground">Order #{orderId}</h3>
          <p className="text-sm text-muted-foreground">Track your delicious meal</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(status)}`}>
          {status}
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="ClockIcon" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Estimated delivery:</span>
        </div>
        <span className="text-sm font-medium text-foreground">{estimatedTime}</span>
      </div>

      <div className="flex items-center space-x-2">
        <div className="flex-1 bg-muted rounded-full h-2">
          <div 
            className="bg-primary rounded-full h-2 transition-all duration-500"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground">{currentStep}/{totalSteps}</span>
      </div>
    </div>
  );
};

export default OrderStatusCard;