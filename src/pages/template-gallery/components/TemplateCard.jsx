import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TemplateCard = ({ 
  template, 
  onPreview, 
  onSelect 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getATSScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-error';
  };

  const getATSScoreBg = (score) => {
    if (score >= 90) return 'bg-success/10';
    if (score >= 75) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div 
      className="bg-card rounded-lg overflow-hidden shadow-warm-md hover:shadow-warm-lg transition-smooth border border-border"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={template?.preview}
          alt={template?.previewAlt}
          className="w-full h-full object-cover transition-smooth"
          style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
        />
        
        {template?.isFeatured && (
          <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-md text-xs font-caption font-medium flex items-center gap-1">
            <Icon name="Star" size={12} color="currentColor" />
            Featured
          </div>
        )}

        {template?.isNew && (
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-md text-xs font-caption font-medium">
            New
          </div>
        )}

        <div className={`absolute inset-0 bg-background/95 flex flex-col items-center justify-center gap-3 transition-smooth ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <Button
            variant="default"
            size="sm"
            onClick={() => onPreview(template)}
            iconName="Eye"
            iconPosition="left"
          >
            Preview
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSelect(template)}
            iconName="Check"
            iconPosition="left"
          >
            Use Template
          </Button>
        </div>
      </div>
      <div className="p-4 md:p-5 lg:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-heading font-semibold text-base md:text-lg text-foreground line-clamp-1">
            {template?.name}
          </h3>
          <div className={`${getATSScoreBg(template?.atsScore)} ${getATSScoreColor(template?.atsScore)} px-2 py-1 rounded text-xs font-caption font-medium whitespace-nowrap flex items-center gap-1`}>
            <Icon name="Target" size={12} color="currentColor" />
            {template?.atsScore}%
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {template?.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {template?.industries?.slice(0, 2)?.map((industry, index) => (
            <span 
              key={index}
              className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs font-caption"
            >
              {industry}
            </span>
          ))}
          {template?.industries?.length > 2 && (
            <span className="text-xs text-muted-foreground font-caption">
              +{template?.industries?.length - 2} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5]?.map((star) => (
              <Icon
                key={star}
                name={star <= template?.rating ? "Star" : "Star"}
                size={14}
                color={star <= template?.rating ? "var(--color-warning)" : "var(--color-muted)"}
                className={star <= template?.rating ? "fill-current" : ""}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1 font-caption">
              ({template?.downloads})
            </span>
          </div>
          <span className="text-xs text-muted-foreground font-caption capitalize">
            {template?.style}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;