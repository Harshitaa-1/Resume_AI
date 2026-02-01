import React from 'react';
import Icon from '../../../components/AppIcon';

const StepIndicator = ({ steps, currentStep, onStepClick }) => {
  const getStepStatus = (stepIndex) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'active';
    return 'upcoming';
  };

  return (
    <div className="w-full bg-card rounded-lg shadow-warm-md p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between">
        {steps?.map((step, index) => (
          <React.Fragment key={step?.id}>
            <div 
              className="flex flex-col items-center gap-2 cursor-pointer transition-smooth"
              onClick={() => onStepClick(index)}
            >
              <div className={`
                w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center
                transition-smooth
                ${getStepStatus(index) === 'completed' ? 'bg-success text-success-foreground' : ''}
                ${getStepStatus(index) === 'active' ? 'bg-primary text-primary-foreground' : ''}
                ${getStepStatus(index) === 'upcoming' ? 'bg-muted text-muted-foreground' : ''}
              `}>
                {getStepStatus(index) === 'completed' ? (
                  <Icon name="Check" size={20} color="currentColor" />
                ) : (
                  <span className="font-heading font-semibold text-sm md:text-base">
                    {index + 1}
                  </span>
                )}
              </div>
              <span className={`
                font-caption text-xs md:text-sm text-center hidden md:block
                ${getStepStatus(index) === 'active' ? 'text-primary font-medium' : 'text-muted-foreground'}
              `}>
                {step?.label}
              </span>
            </div>
            {index < steps?.length - 1 && (
              <div className={`
                flex-1 h-0.5 mx-2 md:mx-4 transition-smooth
                ${index < currentStep ? 'bg-success' : 'bg-border'}
              `} />
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="md:hidden mt-4 text-center">
        <span className="font-caption text-sm text-primary font-medium">
          {steps?.[currentStep]?.label}
        </span>
      </div>
    </div>
  );
};

export default StepIndicator;