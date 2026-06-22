'use client';

import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Icon from '@/components/ui/AppIcon';

interface BusinessInsightsProps {
  className?: string;
}

const BusinessInsights = ({ className = '' }: BusinessInsightsProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter'>('month');

  const popularItemsData = [
    { name: 'Dal Chawal Combo', orders: 145, revenue: 17400, color: '#D97706' },
    { name: 'South Indian Thali', orders: 98, revenue: 17640, color: '#059669' },
    { name: 'Gujarati Thali', orders: 76, revenue: 15200, color: '#DC2626' },
    { name: 'Rajma Rice Bowl', orders: 67, revenue: 9380, color: '#7C3AED' },
    { name: 'Chole Bhature', orders: 54, revenue: 7560, color: '#EA580C' }
  ];

  const customerSegmentData = [
    { name: 'Regular Subscribers', value: 45, color: '#D97706' },
    { name: 'Occasional Orders', value: 35, color: '#059669' },
    { name: 'New Customers', value: 20, color: '#DC2626' }
  ];

  const peakHoursData = [
    { hour: '11 AM', orders: 12 },
    { hour: '12 PM', orders: 28 },
    { hour: '1 PM', orders: 45 },
    { hour: '2 PM', orders: 32 },
    { hour: '7 PM', orders: 38 },
    { hour: '8 PM', orders: 52 },
    { hour: '9 PM', orders: 29 }
  ];

  const businessMetrics = [
    {
      title: 'Customer Retention',
      value: '78%',
      change: '+5.2%',
      changeType: 'positive' as const,
      icon: 'UserGroupIcon',
      description: 'Customers who reorder within 30 days'
    },
    {
      title: 'Average Order Value',
      value: '₹156',
      change: '+12.8%',
      changeType: 'positive' as const,
      icon: 'CurrencyRupeeIcon',
      description: 'Mean value per order this month'
    },
    {
      title: 'Delivery Rating',
      value: '4.7/5',
      change: '+0.3',
      changeType: 'positive' as const,
      icon: 'TruckIcon',
      description: 'Average delivery experience rating'
    },
    {
      title: 'Kitchen Efficiency',
      value: '92%',
      change: '-2.1%',
      changeType: 'negative' as const,
      icon: 'ClockIcon',
      description: 'Orders prepared within promised time'
    }
  ];

  const recommendations = [
    {
      type: 'opportunity',
      title: 'Peak Hour Optimization',
      description: 'Consider increasing Dal Chawal Combo availability during 1-2 PM peak hours',
      action: 'Adjust Inventory',
      priority: 'high'
    },
    {
      type: 'improvement',
      title: 'Customer Retention',
      description: 'Introduce loyalty rewards for customers with 5+ orders',
      action: 'Create Program',
      priority: 'medium'
    },
    {
      type: 'alert',
      title: 'Kitchen Efficiency',
      description: 'Preparation time has increased by 2 minutes on average',
      action: 'Review Process',
      priority: 'high'
    },
    {
      type: 'success',
      title: 'Revenue Growth',
      description: 'South Indian Thali showing 25% month-over-month growth',
      action: 'Expand Menu',
      priority: 'low'
    }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-brand">
          <p className="font-medium text-popover-foreground">{payload[0].payload.name}</p>
          <p className="text-primary">Orders: {payload[0].payload.orders}</p>
          <p className="text-accent">Revenue: ₹{payload[0].payload.revenue.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-error/30 bg-error/5';
      case 'medium': return 'border-warning/30 bg-warning/5';
      case 'low': return 'border-success/30 bg-success/5';
      default: return 'border-border bg-card';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return 'LightBulbIcon';
      case 'improvement': return 'ArrowTrendingUpIcon';
      case 'alert': return 'ExclamationTriangleIcon';
      case 'success': return 'CheckCircleIcon';
      default: return 'InformationCircleIcon';
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Business Metrics */}
      <div className="bg-card rounded-lg p-6 shadow-warm border border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-poppins font-semibold text-foreground">Business Insights</h3>
            <p className="text-sm text-muted-foreground">Key performance indicators and analytics</p>
          </div>
          
          <div className="flex bg-muted rounded-lg p-1">
            {(['week', 'month', 'quarter'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-warm ${
                  selectedPeriod === period
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {businessMetrics.map((metric, index) => (
            <div key={index} className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <Icon name={metric.icon as any} size={20} className="text-primary" />
                <span className={`text-sm font-medium ${
                  metric.changeType === 'positive' ? 'text-success' : 'text-error'
                }`}>
                  {metric.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
              <p className="text-sm text-muted-foreground">{metric.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Popular Items */}
          <div>
            <h4 className="font-poppins font-semibold text-foreground mb-4">Popular Menu Items</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={popularItemsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#FDE68A" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#6B7280"
                    fontSize={10}
                    tickLine={false}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    stroke="#6B7280"
                    fontSize={12}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="orders" fill="#D97706" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Customer Segments */}
          <div>
            <h4 className="font-poppins font-semibold text-foreground mb-4">Customer Segments</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={customerSegmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {customerSegmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Percentage']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              {customerSegmentData.map((segment, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: segment.color }}
                  />
                  <span className="text-sm text-foreground">{segment.name}</span>
                  <span className="text-sm text-muted-foreground">({segment.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Peak Hours Analysis */}
      <div className="bg-card rounded-lg p-6 shadow-warm border border-border">
        <h3 className="text-lg font-poppins font-semibold text-foreground mb-4">Peak Hours Analysis</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={peakHoursData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#FDE68A" />
              <XAxis 
                dataKey="hour" 
                stroke="#6B7280"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="#6B7280"
                fontSize={12}
                tickLine={false}
              />
              <Tooltip 
                formatter={(value) => [`${value} orders`, 'Orders']}
                labelFormatter={(label) => `Time: ${label}`}
              />
              <Bar dataKey="orders" fill="#059669" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-card rounded-lg p-6 shadow-warm border border-border">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="SparklesIcon" size={20} className="text-primary" />
          <h3 className="text-lg font-poppins font-semibold text-foreground">AI Recommendations</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec, index) => (
            <div key={index} className={`p-4 rounded-lg border ${getPriorityColor(rec.priority)}`}>
              <div className="flex items-start space-x-3">
                <Icon 
                  name={getTypeIcon(rec.type) as any} 
                  size={20} 
                  className={`mt-1 ${
                    rec.priority === 'high' ? 'text-error' :
                    rec.priority === 'medium' ? 'text-warning' : 'text-success'
                  }`}
                />
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                  <button className="mt-3 px-3 py-1 bg-primary text-primary-foreground text-sm rounded-md hover:bg-primary/90 transition-warm">
                    {rec.action}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessInsights;