import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Order {
  id: string;
  providerName: string;
  providerImage: string;
  providerAlt: string;
  items: string[];
  orderDate: string;
  deliveryTime: string;
  status: 'delivered' | 'preparing' | 'on-way' | 'cancelled';
  total: number;
  rating?: number;
  canReorder: boolean;
}

interface RecentOrdersProps {
  className?: string;
}

const RecentOrders = ({ className = '' }: RecentOrdersProps) => {
  const orders: Order[] = [
  {
    id: "ORD_2024_001",
    providerName: "Amma's Kitchen",
    providerImage: "https://images.unsplash.com/photo-1724258570436-9aed2eddd203",
    providerAlt: "Traditional South Indian kitchen with brass utensils and banana leaves",
    items: ["Sambar Rice", "Rasam", "Curd Rice", "Pickle"],
    orderDate: "Nov 14, 2024",
    deliveryTime: "12:45 PM",
    status: "delivered",
    total: 120,
    rating: 5,
    canReorder: true
  },
  {
    id: "ORD_2024_002",
    providerName: "Punjabi Tadka",
    providerImage: "https://images.unsplash.com/photo-1574934861632-463639dfdfc1",
    providerAlt: "Colorful Punjabi thali with rotis, dal, and vegetables on wooden table",
    items: ["Dal Makhani", "Butter Naan", "Jeera Rice", "Raita"],
    orderDate: "Nov 13, 2024",
    deliveryTime: "7:30 PM",
    status: "delivered",
    total: 180,
    rating: 4,
    canReorder: true
  },
  {
    id: "ORD_2024_003",
    providerName: "Mumbai Street Food",
    providerImage: "https://images.unsplash.com/photo-1711020383088-344cf1fd61db",
    providerAlt: "Colorful Mumbai street food platter with pav bhaji, vada pav, and chutneys",
    items: ["Pav Bhaji", "Vada Pav", "Bhel Puri"],
    orderDate: "Nov 12, 2024",
    deliveryTime: "6:15 PM",
    status: "delivered",
    total: 95,
    canReorder: true
  },
  {
    id: "ORD_2024_004",
    providerName: "Ghar Jaisa Khana",
    providerImage: "https://images.unsplash.com/photo-1682566663308-db19d61de0c3",
    providerAlt: "Homestyle Indian meal with rice, dal, sabzi, and roti in steel containers",
    items: ["Rajma Rice", "Aloo Gobi", "Chapati", "Salad"],
    orderDate: "Nov 11, 2024",
    deliveryTime: "1:20 PM",
    status: "preparing",
    total: 140,
    canReorder: false
  }];


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':return 'text-success bg-success/10';
      case 'preparing':return 'text-warning bg-warning/10';
      case 'on-way':return 'text-accent bg-accent/10';
      case 'cancelled':return 'text-error bg-error/10';
      default:return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered':return 'Delivered';
      case 'preparing':return 'Preparing';
      case 'on-way':return 'On the Way';
      case 'cancelled':return 'Cancelled';
      default:return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':return 'CheckCircleIcon';
      case 'preparing':return 'ClockIcon';
      case 'on-way':return 'TruckIcon';
      case 'cancelled':return 'XCircleIcon';
      default:return 'ClockIcon';
    }
  };

  return (
    <div className={`bg-card rounded-xl p-6 shadow-warm border border-border ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-poppins font-semibold text-foreground">Recent Orders</h2>
        <Link
          href="/live-order-tracking"
          className="text-primary hover:text-primary/80 text-sm font-medium transition-warm">

          View All Orders
        </Link>
      </div>

      <div className="space-y-4">
        {orders.map((order) =>
        <div key={order.id} className="flex items-start space-x-4 p-4 bg-background rounded-lg border border-border hover:shadow-warm transition-warm">
            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
              <AppImage
              src={order.providerImage}
              alt={order.providerAlt}
              className="w-full h-full object-cover" />

            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-foreground">{order.providerName}</h3>
                <span className="text-sm font-semibold text-primary">₹{order.total}</span>
              </div>
              
              <div className="flex items-center space-x-2 mb-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  <Icon name={getStatusIcon(order.status) as any} size={12} className="mr-1" />
                  {getStatusText(order.status)}
                </span>
                <span className="text-xs text-muted-foreground">#{order.id}</span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                {order.items.join(", ")}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{order.orderDate}</span>
                  <span>•</span>
                  <span>{order.deliveryTime}</span>
                  {order.rating &&
                <>
                      <span>•</span>
                      <div className="flex items-center">
                        <Icon name="StarIcon" size={12} className="text-warning mr-1" variant="solid" />
                        <span>{order.rating}/5</span>
                      </div>
                    </>
                }
                </div>
                
                <div className="flex items-center space-x-2">
                  {order.canReorder &&
                <button className="text-xs text-primary hover:text-primary/80 font-medium transition-warm">
                      Reorder
                    </button>
                }
                  {order.status === 'delivered' && !order.rating &&
                <button className="text-xs text-accent hover:text-accent/80 font-medium transition-warm">
                      Rate
                    </button>
                }
                  {order.status === 'preparing' || order.status === 'on-way' ?
                <Link
                  href="/live-order-tracking"
                  className="text-xs text-accent hover:text-accent/80 font-medium transition-warm">

                      Track
                    </Link> :
                null}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <Link
          href="/tiffin-provider-marketplace"
          className="flex items-center justify-center w-full py-3 bg-primary/10 hover:bg-primary/20 text-primary font-medium rounded-lg transition-warm">

          <Icon name="ShoppingBagIcon" size={20} className="mr-2" />
          Browse Tiffin Providers
        </Link>
      </div>
    </div>);

};

export default RecentOrders;