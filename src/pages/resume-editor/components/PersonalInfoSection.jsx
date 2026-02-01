import React from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const PersonalInfoSection = ({ 
  data = {}, 
  onChange = () => {},
  onDragStart = () => {},
  onDragEnd = () => {},
  isDragging = false 
}) => {
  const handleInputChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div 
      className={`bg-card rounded-lg border border-border p-4 md:p-6 transition-all ${isDragging ? 'opacity-50' : ''}`}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <div className="cursor-move">
            <Icon name="GripVertical" size={20} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground">
            Personal Information
          </h3>
        </div>
        <button 
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          aria-label="Toggle section visibility"
        >
          <Icon name="Eye" size={18} color="var(--color-muted-foreground)" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={data?.fullName || ''}
          onChange={(e) => handleInputChange('fullName', e?.target?.value)}
          required
        />
        <Input
          label="Professional Title"
          type="text"
          placeholder="Senior Software Engineer"
          value={data?.title || ''}
          onChange={(e) => handleInputChange('title', e?.target?.value)}
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="john.doe@email.com"
          value={data?.email || ''}
          onChange={(e) => handleInputChange('email', e?.target?.value)}
          required
        />
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={data?.phone || ''}
          onChange={(e) => handleInputChange('phone', e?.target?.value)}
        />
        <Input
          label="Location"
          type="text"
          placeholder="San Francisco, CA"
          value={data?.location || ''}
          onChange={(e) => handleInputChange('location', e?.target?.value)}
        />
        <Input
          label="LinkedIn Profile"
          type="url"
          placeholder="linkedin.com/in/johndoe"
          value={data?.linkedin || ''}
          onChange={(e) => handleInputChange('linkedin', e?.target?.value)}
        />
        <div className="md:col-span-2">
          <Input
            label="Professional Summary"
            type="text"
            placeholder="Brief overview of your professional background and key achievements"
            value={data?.summary || ''}
            onChange={(e) => handleInputChange('summary', e?.target?.value)}
            description="2-3 sentences highlighting your expertise and career goals"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoSection;