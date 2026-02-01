import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ProjectsSection = ({ 
  projects = [], 
  onChange = () => {},
  onDragStart = () => {},
  onDragEnd = () => {},
  isDragging = false 
}) => {
  const [expandedItems, setExpandedItems] = useState([0]);

  const handleAddProject = () => {
    onChange([...projects, {
      id: Date.now(),
      name: '',
      role: '',
      duration: '',
      technologies: '',
      description: '',
      achievements: [''],
      link: ''
    }]);
    setExpandedItems([...expandedItems, projects?.length]);
  };

  const handleRemoveProject = (index) => {
    const updated = projects?.filter((_, i) => i !== index);
    onChange(updated);
    setExpandedItems(expandedItems?.filter(i => i !== index));
  };

  const handleProjectChange = (index, field, value) => {
    const updated = [...projects];
    updated[index] = { ...updated?.[index], [field]: value };
    onChange(updated);
  };

  const handleAchievementChange = (projIndex, achIndex, value) => {
    const updated = [...projects];
    updated[projIndex].achievements[achIndex] = value;
    onChange(updated);
  };

  const handleAddAchievement = (projIndex) => {
    const updated = [...projects];
    updated?.[projIndex]?.achievements?.push('');
    onChange(updated);
  };

  const handleRemoveAchievement = (projIndex, achIndex) => {
    const updated = [...projects];
    updated[projIndex].achievements = updated?.[projIndex]?.achievements?.filter((_, i) => i !== achIndex);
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
            Projects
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
        {projects?.map((project, index) => (
          <div key={project?.id || index} className="border border-border rounded-lg p-4">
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
                  {project?.name || `Project ${index + 1}`}
                </span>
              </button>
              <button
                onClick={() => handleRemoveProject(index)}
                className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                aria-label="Remove project"
              >
                <Icon name="Trash2" size={16} color="var(--color-destructive)" />
              </button>
            </div>

            {expandedItems?.includes(index) && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Project Name"
                    type="text"
                    placeholder="E-commerce Platform"
                    value={project?.name || ''}
                    onChange={(e) => handleProjectChange(index, 'name', e?.target?.value)}
                    required
                  />
                  <Input
                    label="Your Role"
                    type="text"
                    placeholder="Lead Developer"
                    value={project?.role || ''}
                    onChange={(e) => handleProjectChange(index, 'role', e?.target?.value)}
                  />
                  <Input
                    label="Duration"
                    type="text"
                    placeholder="Jan 2024 - Mar 2024"
                    value={project?.duration || ''}
                    onChange={(e) => handleProjectChange(index, 'duration', e?.target?.value)}
                  />
                  <Input
                    label="Technologies Used"
                    type="text"
                    placeholder="React, Node.js, MongoDB"
                    value={project?.technologies || ''}
                    onChange={(e) => handleProjectChange(index, 'technologies', e?.target?.value)}
                  />
                  <div className="md:col-span-2">
                    <Input
                      label="Project Link (Optional)"
                      type="url"
                      placeholder="https://github.com/username/project"
                      value={project?.link || ''}
                      onChange={(e) => handleProjectChange(index, 'link', e?.target?.value)}
                    />
                  </div>
                </div>

                <div>
                  <Input
                    label="Project Description"
                    type="text"
                    placeholder="Brief overview of the project and your contributions"
                    value={project?.description || ''}
                    onChange={(e) => handleProjectChange(index, 'description', e?.target?.value)}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-caption font-medium text-sm text-foreground">
                      Key Achievements & Features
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
                    {project?.achievements?.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="Describe a key feature or achievement"
                          value={achievement}
                          onChange={(e) => handleAchievementChange(index, achIndex, e?.target?.value)}
                        />
                        {project?.achievements?.length > 1 && (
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
          onClick={handleAddProject}
          iconName="Plus"
          iconPosition="left"
          fullWidth
        >
          Add Project
        </Button>
      </div>
    </div>
  );
};

export default ProjectsSection;