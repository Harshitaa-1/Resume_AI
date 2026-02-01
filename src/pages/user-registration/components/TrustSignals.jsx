import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      text: 'SSL Encrypted',
      color: 'var(--color-success)'
    },
    {
      icon: 'Lock',
      text: 'Secure Data',
      color: 'var(--color-primary)'
    },
    {
      icon: 'CheckCircle2',
      text: 'GDPR Compliant',
      color: 'var(--color-accent)'
    }
  ];

  return (
    <div className="w-full space-y-4 md:space-y-5 lg:space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 lg:gap-8">
        {trustFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center gap-2">
            <Icon name={feature?.icon} size={18} color={feature?.color} />
            <span className="text-xs md:text-sm font-caption text-muted-foreground">
              {feature?.text}
            </span>
          </div>
        ))}
      </div>
      <div className="text-center">
        <p className="text-xs md:text-sm text-muted-foreground font-caption">
          By creating an account, you agree to our{' '}
          <a href="#" className="text-primary hover:underline font-medium">
            Terms of Service
          </a>
          ,{' '}
          <a href="#" className="text-primary hover:underline font-medium">
            Privacy Policy
          </a>
          , and{' '}
          <a href="#" className="text-primary hover:underline font-medium">
            Cookie Policy
          </a>
        </p>
      </div>
      <div className="bg-muted rounded-lg p-4 md:p-5 lg:p-6">
        <div className="flex items-start gap-3">
          <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm md:text-base font-caption font-semibold text-foreground">
              Why create an account?
            </h4>
            <ul className="space-y-1 text-xs md:text-sm text-muted-foreground font-caption">
              <li className="flex items-start gap-2">
                <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                <span>Save and manage multiple resumes</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                <span>Access AI-powered content generation</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                <span>Export to PDF and multiple formats</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                <span>Track resume performance analytics</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;