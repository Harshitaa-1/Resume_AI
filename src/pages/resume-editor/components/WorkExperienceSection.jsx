import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const WorkExperienceSection = ({ 
  experiences = [], 
  onChange = () => {},
  onDragStart = () => {},
  onDragEnd = () => {},
  isDragging = false 
}) => {
  const [expandedItems, setExpandedItems] = useState([0]);

  const handleAddExperience = () => {
    onChange([...experiences, {
      id: Date.now(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: ['']
    }]);
    setExpandedItems([...expandedItems, experiences?.length]);
  };

  const handleRemoveExperience = (index) => {
    const updated = experiences?.filter((_, i) => i !== index);
    onChange(updated);
    setExpandedItems(expandedItems?.filter(i => i !== index));
  };

  const handleExperienceChange = (index, field, value) => {
    const updated = [...experiences];
    updated[index] = { ...updated?.[index], [field]: value };
    onChange(updated);
  };

  const handleAchievementChange = (expIndex, achIndex, value) => {
    const updated = [...experiences];
    updated[expIndex].achievements[achIndex] = value;
    onChange(updated);
  };

  const handleAddAchievement = (expIndex) => {
    const updated = [...experiences];
    updated?.[expIndex]?.achievements?.push('');
    onChange(updated);
  };

  const handleRemoveAchievement = (expIndex, achIndex) => {
    const updated = [...experiences];
    updated[expIndex].achievements = updated?.[expIndex]?.achievements?.filter((_, i) => i !== achIndex);
    onChange(updated);
  };

  const toggleExpand = (index) => {
    if (expandedItems?.includes(index)) {
      setExpandedItems(expandedItems?.filter(i => i !== index));
    } else {
      setExpandedItems([...expandedItems, index]);
    }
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
            Work Experience
          </h3>
        </div>
        <button 
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          aria-label="Toggle section visibility"
        >
          <Icon name="Eye" size={18} color="var(--color-muted-foreground)" />
        </button>
      </div>
      <div className="space-y-4">
        {experiences?.map((exp, index) => (
          <div key={exp?.id || index} className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => toggleExpand(index)}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Icon 
                  name={expandedItems?.includes(index) ? "ChevronDown" : "ChevronRight"} 
                  size={20} 
                />
                <span className="font-caption font-medium text-sm md:text-base">
                  {exp?.position || `Experience ${index + 1}`}
                </span>
              </button>
              <button
                onClick={() => handleRemoveExperience(index)}
                className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                aria-label="Remove experience"
              >
                <Icon name="Trash2" size={16} color="var(--color-destructive)" />
              </button>
            </div>

            {expandedItems?.includes(index) && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Company Name"
                    type="text"
                    placeholder="Tech Corp Inc."
                    value={exp?.company || ''}
                    onChange={(e) => handleExperienceChange(index, 'company', e?.target?.value)}
                    required
                  />
                  <Input
                    label="Position Title"
                    type="text"
                    placeholder="Senior Software Engineer"
                    value={exp?.position || ''}
                    onChange={(e) => handleExperienceChange(index, 'position', e?.target?.value)}
                    required
                  />
                  <Input
                    label="Location"
                    type="text"
                    placeholder="San Francisco, CA"
                    value={exp?.location || ''}
                    onChange={(e) => handleExperienceChange(index, 'location', e?.target?.value)}
                  />
                  <Input
                    label="Start Date"
                    type="date"
                    value={exp?.startDate || ''}
                    onChange={(e) => handleExperienceChange(index, 'startDate', e?.target?.value)}
                    required
                  />
                  <Input
                    label="End Date"
                    type="date"
                    value={exp?.endDate || ''}
                    onChange={(e) => handleExperienceChange(index, 'endDate', e?.target?.value)}
                    disabled={exp?.current}
                  />
                  <div className="flex items-center pt-6">
                    <Checkbox
                      label="Currently working here"
                      checked={exp?.current || false}
                      onChange={(e) => handleExperienceChange(index, 'current', e?.target?.checked)}
                    />
                  </div>
                </div>

                <div>
                  <Input
                    label="Job Description"
                    type="text"
                    placeholder="Brief overview of your role and responsibilities"
                    value={exp?.description || ''}
                    onChange={(e) => handleExperienceChange(index, 'description', e?.target?.value)}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-caption font-medium text-sm text-foreground">
                      Key Achievements
                    </label>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleAddAchievement(index)}
                      iconName="Plus"
                      iconPosition="left"
                    >
                      Add Achievement
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {exp?.achievements?.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="Describe a key achievement or responsibility"
                          value={achievement}
                          onChange={(e) => handleAchievementChange(index, achIndex, e?.target?.value)}
                        />
                        {exp?.achievements?.length > 1 && (
                          <button
                            onClick={() => handleRemoveAchievement(index, achIndex)}
                            className="p-2 hover:bg-destructive/10 rounded-lg transition-colors flex-shrink-0"
                            aria-label="Remove achievement"
                          >
                            <Icon name="X" size={16} color="var(--color-destructive)" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        <Button
          variant="outline"
          size="sm"
          onClick={handleAddExperience}
          iconName="Plus"
          iconPosition="left"
          fullWidth
        >
          Add Work Experience
        </Button>
      </div>
    </div>
  );
};

export default WorkExperienceSection;