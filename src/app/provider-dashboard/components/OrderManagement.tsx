'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Order {
  id: string;
  customerName: string;
  items: string[];
  amount: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  orderTime: string;
  deliveryTime: string;
  customerPhone: string;
  address: string;
}

interface OrderManagementProps {
  className?: string;
}

const OrderManagement = ({ className = '' }: OrderManagementProps) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const orders: Order[] = [
    {
      id: 'TH001247',
      customerName: 'Priya Sharma',
      items: ['Dal Chawal Combo', 'Mixed Vegetable Curry', 'Chapati (4 pcs)'],
      amount: 180,
      status: 'preparing',
      orderTime: '12:30 PM',
      deliveryTime: '1:15 PM',
      customerPhone: '+91 98765 43210',
      address: 'Flat 302, Sunrise Apartments, Koramangala, Bangalore'
    },
    {
      id: 'TH001248',
      customerName: 'Rahul Gupta',
      items: ['Rajma Rice Bowl', 'Aloo Gobi', 'Pickle'],
      amount: 160,
      status: 'ready',
      orderTime: '12:45 PM',
      deliveryTime: '1:30 PM',
      customerPhone: '+91 87654 32109',
      address: 'Office 15B, Tech Park, Whitefield, Bangalore'
    },
    {
      id: 'TH001249',
      customerName: 'Anjali Patel',
      items: ['South Indian Thali', 'Sambar', 'Coconut Chutney'],
      amount: 220,
      status: 'pending',
      orderTime: '1:00 PM',
      deliveryTime: '1:45 PM',
      customerPhone: '+91 76543 21098',
      address: 'House 45, Brigade Road, MG Road, Bangalore'
    },
    {
      id: 'TH001250',
      customerName: 'Vikram Singh',
      items: ['Chole Bhature', 'Lassi', 'Onion Salad'],
      amount: 140,
      status: 'delivered',
      orderTime: '11:30 AM',
      deliveryTime: '12:15 PM',
      customerPhone: '+91 65432 10987',
      address: 'Apartment 7A, Green Valley, HSR Layout, Bangalore'
    }
  ];

  const statusColors = {
    pending: 'bg-warning/10 text-warning border-warning/20',
    preparing: 'bg-primary/10 text-primary border-primary/20',
    ready: 'bg-accent/10 text-accent border-accent/20',
    delivered: 'bg-success/10 text-success border-success/20',
    cancelled: 'bg-error/10 text-error border-error/20'
  };

  const statusIcons = {
    pending: 'ClockIcon',
    preparing: 'FireIcon',
    ready: 'CheckCircleIcon',
    delivered: 'TruckIcon',
    cancelled: 'XCircleIcon'
  };

  const filteredOrders = selectedStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === selectedStatus);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    // Mock status update - in real app this would call an API
    console.log(`Updating order ${orderId} to ${newStatus}`);
  };

  return (
    <div className={`bg-card rounded-lg shadow-warm border border-border ${className}`}>
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-poppins font-semibold text-foreground">Order Management</h3>
            <p className="text-sm text-muted-foreground">Track and manage your incoming orders</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-warm">
            <Icon name="PlusIcon" size={16} />
            <span className="font-medium">New Order</span>
          </button>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap gap-2">
          {['all', 'pending', 'preparing', 'ready', 'delivered'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1 text-sm font-medium rounded-full transition-warm ${
                selectedStatus === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status !== 'all' && (
                <span className="ml-1 text-xs">
                  ({orders.filter(o => o.status === status).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="border border-border rounded-lg p-4 hover:shadow-warm transition-warm cursor-pointer"
              onClick={() => setSelectedOrder(order)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="font-poppins font-semibold text-foreground">#{order.id}</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusColors[order.status]}`}>
                      <Icon name={statusIcons[order.status] as any} size={12} className="inline mr-1" />
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="font-medium text-foreground">{order.customerName}</p>
                      <p className="text-sm text-muted-foreground">{order.customerPhone}</p>
                      <p className="text-sm text-muted-foreground mt-1">{order.address}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Items:</p>
                      <ul className="text-sm text-foreground">
                        {order.items.map((item, index) => (
                          <li key={index} className="flex items-center">
                            <Icon name="CheckIcon" size={12} className="text-accent mr-1" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="text-right ml-4">
                  <p className="text-lg font-bold text-foreground">₹{order.amount}</p>
                  <p className="text-sm text-muted-foreground">Order: {order.orderTime}</p>
                  <p className="text-sm text-muted-foreground">Delivery: {order.deliveryTime}</p>
                  
                  {order.status === 'pending' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderStatus(order.id, 'preparing');
                      }}
                      className="mt-2 px-3 py-1 bg-primary text-primary-foreground text-sm rounded-md hover:bg-primary/90 transition-warm"
                    >
                      Start Preparing
                    </button>
                  )}
                  
                  {order.status === 'preparing' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderStatus(order.id, 'ready');
                      }}
                      className="mt-2 px-3 py-1 bg-accent text-accent-foreground text-sm rounded-md hover:bg-accent/90 transition-warm"
                    >
                      Mark Ready
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-8">
            <Icon name="InboxIcon" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No orders found for the selected status</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderManagement;