import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters, onClearFilters }) => {
  const navigate = useNavigate();

  if (hasFilters) {
    return (
      <div className="bg-card rounded-lg shadow-warm-sm p-8 md:p-12 lg:p-16 text-center">
        <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
          <Icon name="Search" size={40} color="var(--color-muted-foreground)" />
        </div>
        <h3 className="font-heading font-semibold text-xl md:text-2xl lg:text-3xl text-foreground mb-3">
          No Resumes Found
        </h3>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-caption mb-6 max-w-md mx-auto">
          We couldn't find any resumes matching your current filters. Try adjusting your search criteria.
        </p>
        <Button
          variant="outline"
          onClick={onClearFilters}
          iconName="X"
          iconPosition="left"
        >
          Clear All Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-warm-sm p-8 md:p-12 lg:p-16 text-center">
      <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
        <Icon name="FileText" size={40} color="var(--color-primary)" />
      </div>
      <h3 className="font-heading font-semibold text-xl md:text-2xl lg:text-3xl text-foreground mb-3">
        Create Your First Resume
      </h3>
      <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-caption mb-6 max-w-md mx-auto">
        Get started with our AI-powered resume builder. Create a professional, ATS-optimized resume in minutes.
      </p>
      <Button
        variant="default"
        onClick={() => navigate('/resume-creation-wizard')}
        iconName="Plus"
        iconPosition="left"
      >
        Create New Resume
      </Button>
    </div>
  );
};

export default EmptyState;