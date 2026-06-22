'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  href?: string;
  action?: () => void;
  color: string;
  bgColor: string;
}

interface QuickActionsProps {
  className?: string;
}

const QuickActions = ({ className = '' }: QuickActionsProps) => {
  const [showReorderModal, setShowReorderModal] = useState(false);

  const handleReorderLast = () => {
    setShowReorderModal(true);
    // Simulate reorder process
    setTimeout(() => {
      setShowReorderModal(false);
    }, 2000);
  };

  const actions: QuickAction[] = [
    {
      id: "reorder",
      title: "Reorder Last Meal",
      description: "Sambar Rice from Amma's Kitchen",
      icon: "ArrowPathIcon",
      action: handleReorderLast,
      color: "text-primary",
      bgColor: "bg-primary/10 hover:bg-primary/20"
    },
    {
      id: "subscription",
      title: "Manage Subscriptions",
      description: "Modify your meal plans",
      icon: "CalendarIcon",
      href: "/menu-subscription-hub",
      color: "text-accent",
      bgColor: "bg-accent/10 hover:bg-accent/20"
    },
    {
      id: "track",
      title: "Track Active Orders",
      description: "2 orders in progress",
      icon: "TruckIcon",
      href: "/live-order-tracking",
      color: "text-warning",
      bgColor: "bg-warning/10 hover:bg-warning/20"
    },
    {
      id: "browse",
      title: "Browse Providers",
      description: "Discover new cuisines",
      icon: "MagnifyingGlassIcon",
      href: "/tiffin-provider-marketplace",
      color: "text-secondary",
      bgColor: "bg-secondary/10 hover:bg-secondary/20"
    },
    {
      id: "wallet",
      title: "Wallet & Payments",
      description: "₹1,250 available balance",
      icon: "CreditCardIcon",
      href: "#",
      color: "text-success",
      bgColor: "bg-success/10 hover:bg-success/20"
    },
    {
      id: "support",
      title: "Customer Support",
      description: "Get help & assistance",
      icon: "ChatBubbleLeftRightIcon",
      href: "#",
      color: "text-error",
      bgColor: "bg-error/10 hover:bg-error/20"
    }
  ];

  const ActionButton = ({ action }: { action: QuickAction }) => {
    const content = (
      <div className={`p-4 rounded-xl border border-border transition-warm cursor-pointer ${action.bgColor}`}>
        <div className="flex items-start space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.bgColor}`}>
            <Icon name={action.icon as any} size={20} className={action.color} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm">{action.title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
          </div>
          <Icon name="ChevronRightIcon" size={16} className="text-muted-foreground" />
        </div>
      </div>
    );

    if (action.href) {
      return (
        <Link key={action.id} href={action.href}>
          {content}
        </Link>
      );
    }

    return (
      <button key={action.id} onClick={action.action} className="w-full text-left">
        {content}
      </button>
    );
  };

  return (
    <>
      <div className={`bg-card rounded-xl p-6 shadow-warm border border-border ${className}`}>
        <h2 className="text-xl font-poppins font-semibold text-foreground mb-6">Quick Actions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {actions.map((action) => (
            <ActionButton key={action.id} action={action} />
          ))}
        </div>
      </div>

      {/* Reorder Modal */}
      {showReorderModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 max-w-sm w-full shadow-brand">
            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="CheckCircleIcon" size={32} className="text-success" />
              </div>
              <h3 className="text-lg font-poppins font-semibold text-foreground mb-2">
                Order Placed Successfully!
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Your reorder for Sambar Rice from Amma's Kitchen has been placed. Expected delivery: 12:30 PM
              </p>
              <button
                onClick={() => setShowReorderModal(false)}
                className="w-full py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-warm"
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuickActions;