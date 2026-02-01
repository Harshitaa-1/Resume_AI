import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsCard = ({ icon, label, value, trend, trendValue }) => {
  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-muted-foreground';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-4 md:p-5 lg:p-6 hover:shadow-warm-lg transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name={icon} size={24} color="var(--color-primary)" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 ${getTrendColor()}`}>
            <Icon name={getTrendIcon()} size={16} />
            <span className="text-xs md:text-sm font-caption font-medium">{trendValue}</span>
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <p className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground">
          {value}
        </p>
        <p className="text-sm md:text-base text-muted-foreground font-caption">
          {label}
        </p>
      </div>
    </div>
  );
};

export default StatsCard;