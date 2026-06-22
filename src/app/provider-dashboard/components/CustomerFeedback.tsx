'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Review {
  id: string;
  customerName: string;
  customerImage: string;
  customerAlt: string;
  rating: number;
  comment: string;
  orderItems: string[];
  date: string;
  isVerified: boolean;
  response?: string;
}

interface CustomerFeedbackProps {
  className?: string;
}

const CustomerFeedback = ({ className = '' }: CustomerFeedbackProps) => {
  const [selectedRating, setSelectedRating] = useState<number | 'all'>('all');
  const [showResponseForm, setShowResponseForm] = useState<string | null>(null);
  const [responseText, setResponseText] = useState('');

  const reviews: Review[] = [
  {
    id: 'rev_001',
    customerName: 'Priya Sharma',
    customerImage: "https://images.unsplash.com/photo-1652396944757-ad27b62b33f6",
    customerAlt: 'Young Indian woman with long black hair smiling warmly at camera in casual blue top',
    rating: 5,
    comment: 'Absolutely delicious! The dal chawal combo reminded me of my mother\'s cooking. Perfect spice level and the rice was perfectly cooked. Will definitely order again!',
    orderItems: ['Dal Chawal Combo', 'Mixed Pickle'],
    date: '2 days ago',
    isVerified: true,
    response: 'Thank you so much Priya! We\'re thrilled that our food reminded you of home. Looking forward to serving you again soon! 🙏'
  },
  {
    id: 'rev_002',
    customerName: 'Rahul Gupta',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f184d436-1762274270648.png",
    customerAlt: 'Professional Indian man in white shirt with friendly smile in office setting',
    rating: 4,
    comment: 'Great taste and good portion size. The South Indian thali was authentic and filling. Only suggestion would be to make the sambar a bit more tangy.',
    orderItems: ['South Indian Thali', 'Extra Rice'],
    date: '3 days ago',
    isVerified: true
  },
  {
    id: 'rev_003',
    customerName: 'Anjali Patel',
    customerImage: "https://images.unsplash.com/photo-1652396944757-ad27b62b33f6",
    customerAlt: 'Young Indian woman with curly hair wearing traditional kurta smiling outdoors',
    rating: 5,
    comment: 'Outstanding quality! The Gujarati thali was exactly like what we get at home. Every item was perfectly prepared and the sweet dish was a lovely surprise.',
    orderItems: ['Gujarati Thali', 'Extra Roti'],
    date: '5 days ago',
    isVerified: true,
    response: 'Thank you Anjali! We take great pride in maintaining authentic flavors. Your feedback means the world to us! ❤️'
  },
  {
    id: 'rev_004',
    customerName: 'Vikram Singh',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_135d145a1-1762274454200.png",
    customerAlt: 'Middle-aged Indian man with beard wearing casual shirt with confident expression',
    rating: 3,
    comment: 'Food was okay but delivery was delayed by 20 minutes. The rajma was good but could use more spices. Packaging was excellent though.',
    orderItems: ['Rajma Rice Bowl', 'Lassi'],
    date: '1 week ago',
    isVerified: true
  },
  {
    id: 'rev_005',
    customerName: 'Meera Reddy',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1aaf053a4-1762274464223.png",
    customerAlt: 'Young Indian woman with shoulder-length hair in professional attire smiling confidently',
    rating: 5,
    comment: 'Exceptional service! The food arrived hot and fresh. Love the eco-friendly packaging. The variety in the thali was impressive and everything tasted homemade.',
    orderItems: ['South Indian Thali', 'Filter Coffee'],
    date: '1 week ago',
    isVerified: true
  }];


  const filteredReviews = selectedRating === 'all' ?
  reviews :
  reviews.filter((review) => review.rating === selectedRating);

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: reviews.filter((r) => r.rating === rating).length / reviews.length * 100
  }));

  const handleResponse = (reviewId: string) => {
    if (responseText.trim()) {
      console.log(`Responding to review ${reviewId}: ${responseText}`);
      setShowResponseForm(null);
      setResponseText('');
    }
  };

  const renderStars = (rating: number, size: number = 16) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) =>
        <Icon
          key={star}
          name="StarIcon"
          size={size}
          className={star <= rating ? 'text-warning' : 'text-muted-foreground'} />

        )}
      </div>);

  };

  return (
    <div className={`bg-card rounded-lg shadow-warm border border-border ${className}`}>
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-poppins font-semibold text-foreground">Customer Feedback</h3>
            <p className="text-sm text-muted-foreground">Manage reviews and build customer relationships</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              {renderStars(Math.round(averageRating), 20)}
              <span className="text-xl font-bold text-foreground">{averageRating.toFixed(1)}</span>
            </div>
            <p className="text-sm text-muted-foreground">{reviews.length} reviews</p>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="font-medium text-foreground mb-3">Rating Distribution</h4>
            <div className="space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) =>
              <div key={rating} className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-foreground w-8">{rating}★</span>
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                    className="bg-warning rounded-full h-2 transition-all duration-300"
                    style={{ width: `${percentage}%` }} />

                  </div>
                  <span className="text-sm text-muted-foreground w-8">{count}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-3">Quick Stats</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-2xl font-bold text-foreground">{reviews.filter((r) => r.rating >= 4).length}</p>
                <p className="text-sm text-muted-foreground">Positive Reviews</p>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-2xl font-bold text-foreground">{reviews.filter((r) => !r.response).length}</p>
                <p className="text-sm text-muted-foreground">Pending Responses</p>
              </div>
            </div>
          </div>
        </div>

        {/* Rating Filter */}
        <div className="flex flex-wrap gap-2">
          {['all', 5, 4, 3, 2, 1].map((rating) =>
          <button
            key={rating}
            onClick={() => setSelectedRating(rating)}
            className={`px-3 py-1 text-sm font-medium rounded-full transition-warm ${
            selectedRating === rating ?
            'bg-primary text-primary-foreground' :
            'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'}`
            }>

              {rating === 'all' ? 'All Reviews' : `${rating} Stars`}
            </button>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-6">
          {filteredReviews.map((review) =>
          <div key={review.id} className="border border-border rounded-lg p-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <AppImage
                    src={review.customerImage}
                    alt={review.customerAlt}
                    className="w-full h-full object-cover" />

                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-foreground">{review.customerName}</h4>
                      {review.isVerified &&
                    <Icon name="CheckBadgeIcon" size={16} className="text-accent" />
                    }
                    </div>
                    <div className="flex items-center space-x-2">
                      {renderStars(review.rating)}
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                  </div>

                  <p className="text-foreground mb-3">{review.comment}</p>

                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-1">
                      <Icon name="ShoppingBagIcon" size={14} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {review.orderItems.join(', ')}
                      </span>
                    </div>
                  </div>

                  {review.response ?
                <div className="bg-muted rounded-lg p-3 mt-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="ChatBubbleLeftIcon" size={14} className="text-primary" />
                        <span className="text-sm font-medium text-primary">Your Response</span>
                      </div>
                      <p className="text-sm text-foreground">{review.response}</p>
                    </div> :

                <div className="mt-3">
                      {showResponseForm === review.id ?
                  <div className="space-y-3">
                          <textarea
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                      placeholder="Write a thoughtful response to this review..."
                      className="w-full p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                      rows={3} />

                          <div className="flex items-center space-x-2">
                            <button
                        onClick={() => handleResponse(review.id)}
                        className="px-4 py-2 bg-primary text-primary-foreground text-sm rounded-lg hover:bg-primary/90 transition-warm">

                              Send Response
                            </button>
                            <button
                        onClick={() => {
                          setShowResponseForm(null);
                          setResponseText('');
                        }}
                        className="px-4 py-2 bg-muted text-muted-foreground text-sm rounded-lg hover:bg-muted/80 transition-warm">

                              Cancel
                            </button>
                          </div>
                        </div> :

                  <button
                    onClick={() => setShowResponseForm(review.id)}
                    className="flex items-center space-x-2 px-3 py-2 bg-muted text-muted-foreground text-sm rounded-lg hover:text-foreground hover:bg-muted/80 transition-warm">

                          <Icon name="ChatBubbleLeftIcon" size={14} />
                          <span>Respond to Review</span>
                        </button>
                  }
                    </div>
                }
                </div>
              </div>
            </div>
          )}
        </div>

        {filteredReviews.length === 0 &&
        <div className="text-center py-8">
            <Icon name="ChatBubbleLeftRightIcon" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No reviews found for the selected rating</p>
          </div>
        }
      </div>
    </div>);

};

export default CustomerFeedback;