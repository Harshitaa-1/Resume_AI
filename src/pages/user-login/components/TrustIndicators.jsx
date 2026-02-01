import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const indicators = [
    {
      icon: 'Shield',
      text: 'SSL Encrypted',
      color: 'var(--color-success)'
    },
    {
      icon: 'Lock',
      text: 'Secure Login',
      color: 'var(--color-primary)'
    },
    {
      icon: 'CheckCircle',
      text: 'GDPR Compliant',
      color: 'var(--color-accent)'
    }
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 lg:gap-8 py-4 md:py-5 lg:py-6">
      {indicators?.map((indicator, index) => (
        <div
          key={index}
          className="flex items-center gap-2"
        >
          <Icon
            name={indicator?.icon}
            size={16}
            color={indicator?.color}
            className="flex-shrink-0"
          />
          <span className="text-xs md:text-sm font-caption text-muted-foreground whitespace-nowrap">
            {indicator?.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TrustIndicators;