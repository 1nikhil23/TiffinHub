import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Plan {
  id: string;
  name: string;
  duration: string;
  price: number;
  originalPrice?: number;
  meals: number;
  features: string[];
  popular?: boolean;
  savings?: string;
}

interface SubscriptionPlansProps {
  selectedPlan: string;
  onPlanSelect: (planId: string) => void;
}

const SubscriptionPlans = ({ selectedPlan, onPlanSelect }: SubscriptionPlansProps) => {
  const plans: Plan[] = [
  {
    id: 'daily',
    name: 'Daily Tiffin',
    duration: 'Per Day',
    price: 120,
    meals: 1,
    features: [
    'Fresh daily preparation',
    'Same day delivery',
    'No commitment',
    'Flexible cancellation']

  },
  {
    id: 'weekly',
    name: 'Weekly Plan',
    duration: 'Per Week',
    price: 750,
    originalPrice: 840,
    meals: 7,
    features: [
    '7 days meal planning',
    'Priority delivery',
    '10% cost savings',
    'Weekly menu variety'],

    popular: true,
    savings: '₹90 saved'
  },
  {
    id: 'monthly',
    name: 'Monthly Plan',
    duration: 'Per Month',
    price: 2800,
    originalPrice: 3600,
    meals: 30,
    features: [
    '30 days meal planning',
    'Premium delivery slots',
    '22% cost savings',
    'Nutritional tracking',
    'Family meal options'],

    savings: '₹800 saved'
  }];


  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-poppins font-bold text-foreground mb-2">
          Choose Your Subscription Plan
        </h2>
        <p className="text-muted-foreground">
          Select the perfect plan that fits your lifestyle and dietary needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) =>
        <div
          key={plan.id}
          className={`relative bg-card border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-brand ${
          selectedPlan === plan.id ?
          'border-primary shadow-brand' :
          'border-border hover:border-primary/50'} ${
          plan.popular ? 'ring-2 ring-primary/20' : ''}`}
          onClick={() => onPlanSelect(plan.id)}>

            {plan.popular &&
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm text-right font-black pl-3 pr-0.5 pt-px pb-[3px]">Most Popular

            </span>
              </div>
          }

            {plan.savings &&
          <div className="absolute -top-2 -right-2">
                <div className="bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {plan.savings}
                </div>
              </div>
          }

            <div className="text-center mb-6">
              <h3 className="text-xl font-poppins font-bold text-foreground mb-2">
                {plan.name}
              </h3>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <span className="text-3xl font-bold text-primary">₹{plan.price}</span>
                {plan.originalPrice &&
              <span className="text-lg text-muted-foreground line-through">
                    ₹{plan.originalPrice}
                  </span>
              }
              </div>
              <p className="text-sm text-muted-foreground">{plan.duration}</p>
              <p className="text-sm text-foreground font-medium mt-1">
                {plan.meals} meal{plan.meals > 1 ? 's' : ''} included
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {plan.features.map((feature, index) =>
            <div key={index} className="flex items-center space-x-3">
                  <Icon
                name="CheckCircleIcon"
                size={20}
                className="text-accent flex-shrink-0" />

                  <span className="text-sm text-foreground">{feature}</span>
                </div>
            )}
            </div>

            <button
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
            selectedPlan === plan.id ?
            'bg-primary text-white shadow-warm' :
            'bg-muted text-foreground hover:bg-primary hover:text-white'}`
            }>

              {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
            </button>
          </div>
        )}
      </div>
    </div>);

};

export default SubscriptionPlans;