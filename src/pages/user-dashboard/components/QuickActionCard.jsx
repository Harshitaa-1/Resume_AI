
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickActionCard = ({ icon, title, description, route, iconColor }) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(route)}
      className="bg-card rounded-lg shadow-warm-sm hover:shadow-warm-md transition-smooth p-4 md:p-5 lg:p-6 text-left w-full group"
    >
      <div className="flex items-start gap-4">
        <div 
          className="w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-smooth"
          style={{ backgroundColor: `${iconColor}15` }}
        >
          <Icon name={icon} size={24} color={iconColor} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-heading font-semibold text-base md:text-lg text-foreground mb-1 line-clamp-1">
            {title}
          </h4>
          <p className="text-sm md:text-base text-muted-foreground font-caption line-clamp-2">
            {description}
          </p>
        </div>

        <Icon 
          name="ChevronRight" 
          size={20} 
          color="var(--color-muted-foreground)"
          className="flex-shrink-0 group-hover:translate-x-1 transition-smooth"
        />
      </div>
    </button>
  );
};

export default QuickActionCard;