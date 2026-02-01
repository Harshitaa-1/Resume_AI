import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterBar = ({ 
  searchQuery, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  filterTemplate, 
  onFilterTemplateChange,
  onClearFilters 
}) => {
  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'score', label: 'Highest Score' }
  ];

  const templateOptions = [
    { value: 'all', label: 'All Templates' },
    { value: 'modern', label: 'Modern Professional' },
    { value: 'classic', label: 'Classic Elegant' },
    { value: 'creative', label: 'Creative Bold' },
    { value: 'minimal', label: 'Minimal Clean' },
    { value: 'executive', label: 'Executive Premium' }
  ];

  return (
    <div className="bg-card rounded-lg shadow-warm-sm p-4 md:p-5 lg:p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-2">
          <Input
            type="search"
            placeholder="Search resumes by title..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full"
          />
        </div>

        <Select
          placeholder="Sort by"
          options={sortOptions}
          value={sortBy}
          onChange={onSortChange}
        />

        <Select
          placeholder="Filter by template"
          options={templateOptions}
          value={filterTemplate}
          onChange={onFilterTemplateChange}
        />
      </div>
      {(searchQuery || sortBy !== 'recent' || filterTemplate !== 'all') && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground font-caption">
            Active filters applied
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default FilterBar;