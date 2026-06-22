import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface TrackingStep {
  id: number;
  title: string;
  description: string;
  time: string;
  status: 'completed' | 'current' | 'pending';
  icon: string;
}

interface TrackingStepsProps {
  steps: TrackingStep[];
}

const TrackingSteps = ({ steps }: TrackingStepsProps) => {
  const getStepStyles = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          circle: 'bg-success border-success text-white',
          line: 'bg-success',
          content: 'text-foreground'
        };
      case 'current':
        return {
          circle: 'bg-primary border-primary text-white animate-pulse',
          line: 'bg-muted',
          content: 'text-foreground'
        };
      case 'pending':
        return {
          circle: 'bg-muted border-border text-muted-foreground',
          line: 'bg-muted',
          content: 'text-muted-foreground'
        };
      default:
        return {
          circle: 'bg-muted border-border text-muted-foreground',
          line: 'bg-muted',
          content: 'text-muted-foreground'
        };
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
      <h3 className="text-lg font-poppins font-semibold text-foreground mb-6">Order Progress</h3>
      
      <div className="space-y-6">
        {steps.map((step, index) => {
          const styles = getStepStyles(step.status);
          const isLast = index === steps.length - 1;
          
          return (
            <div key={step.id} className="relative flex items-start space-x-4">
              {/* Step Circle */}
              <div className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 ${styles.circle}`}>
                <Icon name={step.icon as any} size={20} />
              </div>
              
              {/* Connecting Line */}
              {!isLast && (
                <div className={`absolute left-5 top-10 w-0.5 h-6 ${styles.line}`} />
              )}
              
              {/* Step Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className={`text-sm font-medium ${styles.content}`}>{step.title}</h4>
                  {step.time && (
                    <span className="text-xs text-muted-foreground">{step.time}</span>
                  )}
                </div>
                <p className={`text-sm mt-1 ${styles.content}`}>{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackingSteps;