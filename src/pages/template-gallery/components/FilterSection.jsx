import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterSection = ({ 
  selectedCategory, 
  onCategoryChange, 
  selectedStyle, 
  onStyleChange,
  selectedATSLevel,
  onATSLevelChange,
  resultCount,
  onClearFilters
}) => {
  const categories = [
    { id: 'all', label: 'All Templates', icon: 'LayoutGrid' },
    { id: 'technology', label: 'Technology', icon: 'Code' },
    { id: 'business', label: 'Business', icon: 'Briefcase' },
    { id: 'creative', label: 'Creative', icon: 'Palette' },
    { id: 'healthcare', label: 'Healthcare', icon: 'Heart' },
    { id: 'education', label: 'Education', icon: 'GraduationCap' }
  ];

  const styles = [
    { id: 'all', label: 'All Styles' },
    { id: 'modern', label: 'Modern' },
    { id: 'classic', label: 'Classic' },
    { id: 'creative', label: 'Creative' },
    { id: 'executive', label: 'Executive' }
  ];

  const atsLevels = [
    { id: 'all', label: 'All ATS Scores' },
    { id: 'excellent', label: 'Excellent (90%+)' },
    { id: 'good', label: 'Good (75-89%)' },
    { id: 'fair', label: 'Fair (60-74%)' }
  ];

  const hasActiveFilters = selectedCategory !== 'all' || selectedStyle !== 'all' || selectedATSLevel !== 'all';

  return (
    <div className="bg-card rounded-lg shadow-warm-md border border-border p-4 md:p-5 lg:p-6 mb-6 md:mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-heading font-semibold text-xl md:text-2xl text-foreground mb-1">
            Browse Templates
          </h2>
          <p className="text-sm text-muted-foreground font-caption">
            {resultCount} professional templates available
          </p>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear Filters
          </Button>
        )}
      </div>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-caption font-medium text-foreground mb-3">
            Industry Category
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
            {categories?.map((category) => (
              <button
                key={category?.id}
                onClick={() => onCategoryChange(category?.id)}
                className={`flex flex-col items-center justify-center gap-2 p-3 md:p-4 rounded-lg border transition-smooth ${
                  selectedCategory === category?.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-foreground border-border hover:border-primary/50'
                }`}
              >
                <Icon 
                  name={category?.icon} 
                  size={20} 
                  color="currentColor" 
                />
                <span className="text-xs font-caption font-medium text-center">
                  {category?.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label className="block text-sm font-caption font-medium text-foreground mb-3">
              Design Style
            </label>
            <div className="flex flex-wrap gap-2">
              {styles?.map((style) => (
                <button
                  key={style?.id}
                  onClick={() => onStyleChange(style?.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-caption font-medium transition-smooth ${
                    selectedStyle === style?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {style?.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-caption font-medium text-foreground mb-3">
              ATS Optimization
            </label>
            <div className="flex flex-wrap gap-2">
              {atsLevels?.map((level) => (
                <button
                  key={level?.id}
                  onClick={() => onATSLevelChange(level?.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-caption font-medium transition-smooth ${
                    selectedATSLevel === level?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {level?.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;