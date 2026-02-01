import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const SkillsSection = ({ 
  skills = [], 
  onChange = () => {},
  onDragStart = () => {},
  onDragEnd = () => {},
  isDragging = false 
}) => {
  const [expandedItems, setExpandedItems] = useState([0]);

  const skillCategories = [
    { value: 'technical', label: 'Technical Skills' },
    { value: 'soft', label: 'Soft Skills' },
    { value: 'languages', label: 'Languages' },
    { value: 'tools', label: 'Tools & Technologies' },
    { value: 'certifications', label: 'Certifications' }
  ];

  const proficiencyLevels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'expert', label: 'Expert' }
  ];

  const handleAddSkillCategory = () => {
    onChange([...skills, {
      id: Date.now(),
      category: 'technical',
      items: ['']
    }]);
    setExpandedItems([...expandedItems, skills?.length]);
  };

  const handleRemoveSkillCategory = (index) => {
    const updated = skills?.filter((_, i) => i !== index);
    onChange(updated);
    setExpandedItems(expandedItems?.filter(i => i !== index));
  };

  const handleCategoryChange = (index, field, value) => {
    const updated = [...skills];
    updated[index] = { ...updated?.[index], [field]: value };
    onChange(updated);
  };

  const handleSkillChange = (catIndex, skillIndex, value) => {
    const updated = [...skills];
    updated[catIndex].items[skillIndex] = value;
    onChange(updated);
  };

  const handleAddSkill = (catIndex) => {
    const updated = [...skills];
    updated?.[catIndex]?.items?.push('');
    onChange(updated);
  };

  const handleRemoveSkill = (catIndex, skillIndex) => {
    const updated = [...skills];
    updated[catIndex].items = updated?.[catIndex]?.items?.filter((_, i) => i !== skillIndex);
    onChange(updated);
  };

  const toggleExpand = (index) => {
    if (expandedItems?.includes(index)) {
      setExpandedItems(expandedItems?.filter(i => i !== index));
    } else {
      setExpandedItems([...expandedItems, index]);
    }
  };

  const getCategoryLabel = (value) => {
    return skillCategories?.find(cat => cat?.value === value)?.label || value;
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
            Skills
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
        {skills?.map((skillCat, index) => (
          <div key={skillCat?.id || index} className="border border-border rounded-lg p-4">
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
                  {getCategoryLabel(skillCat?.category)}
                </span>
              </button>
              <button
                onClick={() => handleRemoveSkillCategory(index)}
                className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                aria-label="Remove skill category"
              >
                <Icon name="Trash2" size={16} color="var(--color-destructive)" />
              </button>
            </div>

            {expandedItems?.includes(index) && (
              <div className="space-y-4">
                <Select
                  label="Skill Category"
                  options={skillCategories}
                  value={skillCat?.category || 'technical'}
                  onChange={(value) => handleCategoryChange(index, 'category', value)}
                />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-caption font-medium text-sm text-foreground">
                      Skills in this category
                    </label>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleAddSkill(index)}
                      iconName="Plus"
                      iconPosition="left"
                    >
                      Add Skill
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {skillCat?.items?.map((skill, skillIndex) => (
                      <div key={skillIndex} className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="e.g., React.js, Python, Project Management"
                          value={skill}
                          onChange={(e) => handleSkillChange(index, skillIndex, e?.target?.value)}
                        />
                        {skillCat?.items?.length > 1 && (
                          <button
                            onClick={() => handleRemoveSkill(index, skillIndex)}
                            className="p-2 hover:bg-destructive/10 rounded-lg transition-colors flex-shrink-0"
                            aria-label="Remove skill"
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
          onClick={handleAddSkillCategory}
          iconName="Plus"
          iconPosition="left"
          fullWidth
        >
          Add Skill Category
        </Button>
      </div>
    </div>
  );
};

export default SkillsSection;