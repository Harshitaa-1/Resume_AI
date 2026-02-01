import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const EducationSection = ({ 
  education = [], 
  onChange = () => {},
  onDragStart = () => {},
  onDragEnd = () => {},
  isDragging = false 
}) => {
  const [expandedItems, setExpandedItems] = useState([0]);

  const handleAddEducation = () => {
    onChange([...education, {
      id: Date.now(),
      institution: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      gpa: '',
      achievements: ['']
    }]);
    setExpandedItems([...expandedItems, education?.length]);
  };

  const handleRemoveEducation = (index) => {
    const updated = education?.filter((_, i) => i !== index);
    onChange(updated);
    setExpandedItems(expandedItems?.filter(i => i !== index));
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...education];
    updated[index] = { ...updated?.[index], [field]: value };
    onChange(updated);
  };

  const handleAchievementChange = (eduIndex, achIndex, value) => {
    const updated = [...education];
    updated[eduIndex].achievements[achIndex] = value;
    onChange(updated);
  };

  const handleAddAchievement = (eduIndex) => {
    const updated = [...education];
    updated?.[eduIndex]?.achievements?.push('');
    onChange(updated);
  };

  const handleRemoveAchievement = (eduIndex, achIndex) => {
    const updated = [...education];
    updated[eduIndex].achievements = updated?.[eduIndex]?.achievements?.filter((_, i) => i !== achIndex);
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
            Education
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
        {education?.map((edu, index) => (
          <div key={edu?.id || index} className="border border-border rounded-lg p-4">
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
                  {edu?.degree || `Education ${index + 1}`}
                </span>
              </button>
              <button
                onClick={() => handleRemoveEducation(index)}
                className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                aria-label="Remove education"
              >
                <Icon name="Trash2" size={16} color="var(--color-destructive)" />
              </button>
            </div>

            {expandedItems?.includes(index) && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Institution Name"
                    type="text"
                    placeholder="Stanford University"
                    value={edu?.institution || ''}
                    onChange={(e) => handleEducationChange(index, 'institution', e?.target?.value)}
                    required
                  />
                  <Input
                    label="Degree"
                    type="text"
                    placeholder="Bachelor of Science"
                    value={edu?.degree || ''}
                    onChange={(e) => handleEducationChange(index, 'degree', e?.target?.value)}
                    required
                  />
                  <Input
                    label="Field of Study"
                    type="text"
                    placeholder="Computer Science"
                    value={edu?.field || ''}
                    onChange={(e) => handleEducationChange(index, 'field', e?.target?.value)}
                  />
                  <Input
                    label="Location"
                    type="text"
                    placeholder="Stanford, CA"
                    value={edu?.location || ''}
                    onChange={(e) => handleEducationChange(index, 'location', e?.target?.value)}
                  />
                  <Input
                    label="Start Date"
                    type="date"
                    value={edu?.startDate || ''}
                    onChange={(e) => handleEducationChange(index, 'startDate', e?.target?.value)}
                    required
                  />
                  <Input
                    label="End Date"
                    type="date"
                    value={edu?.endDate || ''}
                    onChange={(e) => handleEducationChange(index, 'endDate', e?.target?.value)}
                    disabled={edu?.current}
                  />
                  <Input
                    label="GPA (Optional)"
                    type="text"
                    placeholder="3.8/4.0"
                    value={edu?.gpa || ''}
                    onChange={(e) => handleEducationChange(index, 'gpa', e?.target?.value)}
                  />
                  <div className="flex items-center pt-6">
                    <Checkbox
                      label="Currently studying here"
                      checked={edu?.current || false}
                      onChange={(e) => handleEducationChange(index, 'current', e?.target?.checked)}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-caption font-medium text-sm text-foreground">
                      Achievements & Activities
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
                    {edu?.achievements?.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="Dean's List, Honors, Relevant coursework, etc."
                          value={achievement}
                          onChange={(e) => handleAchievementChange(index, achIndex, e?.target?.value)}
                        />
                        {edu?.achievements?.length > 1 && (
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
          onClick={handleAddEducation}
          iconName="Plus"
          iconPosition="left"
          fullWidth
        >
          Add Education
        </Button>
      </div>
    </div>
  );
};

export default EducationSection;