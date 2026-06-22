'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface OrderActionsProps {
  orderId: string;
  canModify: boolean;
  onReorder: () => void;
  onSupport: () => void;
  onRateOrder: () => void;
}

const OrderActions = ({ orderId, canModify, onReorder, onSupport, onRateOrder }: OrderActionsProps) => {
  const [showModifyOptions, setShowModifyOptions] = useState(false);

  const handleModifyClick = () => {
    setShowModifyOptions(!showModifyOptions);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
      <h3 className="text-lg font-poppins font-semibold text-foreground mb-4">Quick Actions</h3>
      
      <div className="space-y-3">
        {/* Modify Order */}
        {canModify && (
          <div>
            <button
              onClick={handleModifyClick}
              className="w-full flex items-center justify-between px-4 py-3 bg-warning/10 hover:bg-warning/20 border border-warning/20 text-warning rounded-lg transition-warm"
            >
              <div className="flex items-center space-x-3">
                <Icon name="PencilIcon" size={18} />
                <span className="font-medium">Modify Order</span>
              </div>
              <Icon name={showModifyOptions ? "ChevronUpIcon" : "ChevronDownIcon"} size={16} />
            </button>
            
            {showModifyOptions && (
              <div className="mt-2 p-3 bg-muted/50 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-3">Available modifications:</p>
                <div className="space-y-2">
                  <button className="w-full text-left px-3 py-2 text-sm text-foreground hover:bg-card rounded transition-warm">
                    Change delivery address
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-foreground hover:bg-card rounded transition-warm">
                    Add special instructions
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-foreground hover:bg-card rounded transition-warm">
                    Update contact number
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Reorder */}
        <button
          onClick={onReorder}
          className="w-full flex items-center space-x-3 px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg transition-warm"
        >
          <Icon name="ArrowPathIcon" size={18} />
          <span className="font-medium">Reorder This Meal</span>
        </button>
        
        {/* Rate Order */}
        <button
          onClick={onRateOrder}
          className="w-full flex items-center space-x-3 px-4 py-3 bg-accent hover:bg-accent/90 text-white rounded-lg transition-warm"
        >
          <Icon name="StarIcon" size={18} />
          <span className="font-medium">Rate & Review</span>
        </button>
        
        {/* Support */}
        <button
          onClick={onSupport}
          className="w-full flex items-center space-x-3 px-4 py-3 bg-muted hover:bg-muted/80 text-foreground border border-border rounded-lg transition-warm"
        >
          <Icon name="QuestionMarkCircleIcon" size={18} />
          <span className="font-medium">Need Help?</span>
        </button>
      </div>
      
      {/* Emergency Contact */}
      <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="ExclamationTriangleIcon" size={16} className="text-error" />
          <span className="text-sm font-medium text-error">Emergency Support</span>
        </div>
        <p className="text-xs text-muted-foreground mb-2">For urgent delivery issues or safety concerns</p>
        <button className="text-sm text-error hover:underline font-medium">
          Call Emergency Helpline
        </button>
      </div>
    </div>
  );
};

export default OrderActions;