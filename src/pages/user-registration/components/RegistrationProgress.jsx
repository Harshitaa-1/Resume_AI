import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationProgress = ({ currentStep = 1, totalSteps = 3 }) => {
  const steps = [
    { number: 1, label: 'Account Details', icon: 'User' },
    { number: 2, label: 'Verification', icon: 'Mail' },
    { number: 3, label: 'Complete', icon: 'CheckCircle2' }
  ];

  return (
    <div className="w-full py-4 md:py-6 lg:py-8">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-border -z-10">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          ></div>
        </div>

        {steps?.map((step, index) => (
          <div key={step?.number} className="flex flex-col items-center gap-2 bg-background px-2">
            <div
              className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                step?.number <= currentStep
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              <Icon
                name={step?.icon}
                size={20}
                color={step?.number <= currentStep ? 'var(--color-primary-foreground)' : 'var(--color-muted-foreground)'}
              />
            </div>
            <span
              className={`text-xs md:text-sm font-caption font-medium text-center ${
                step?.number <= currentStep ? 'text-foreground' : 'text-muted-foreground'
              }`}
            >
              {step?.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegistrationProgress;