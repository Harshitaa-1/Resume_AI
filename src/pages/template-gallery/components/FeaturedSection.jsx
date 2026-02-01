import React from 'react';
import Icon from '../../../components/AppIcon';
import TemplateCard from './TemplateCard';

const FeaturedSection = ({ templates, onPreview, onSelect }) => {
  return (
    <div className="mb-8 md:mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="Star" size={24} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="font-heading font-semibold text-xl md:text-2xl lg:text-3xl text-foreground">
            Featured Templates
          </h2>
          <p className="text-sm md:text-base text-muted-foreground font-caption">
            Most popular and highly rated designs
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {templates?.map((template) => (
          <TemplateCard
            key={template?.id}
            template={template}
            onPreview={onPreview}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;