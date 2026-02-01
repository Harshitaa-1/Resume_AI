import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SkillsForm = ({ skills, onChange, errors }) => {
  const [newSkill, setNewSkill] = useState('');
  const [skillCategory, setSkillCategory] = useState('technical');

  const categories = [
    { value: 'technical', label: 'Technical Skills' },
    { value: 'soft', label: 'Soft Skills' },
    { value: 'languages', label: 'Languages' },
    { value: 'tools', label: 'Tools & Technologies' }
  ];

  const suggestedSkills = {
    technical: ["JavaScript", "React", "Node.js", "Python", "Java", "SQL", "AWS", "Docker"],
    soft: ["Leadership", "Communication", "Problem Solving", "Team Collaboration", "Time Management"],
    languages: ["English", "Spanish", "Mandarin", "French", "German"],
    tools: ["Git", "Jira", "Figma", "VS Code", "Slack", "Trello"]
  };

  const addSkill = () => {
    if (newSkill?.trim()) {
      const categorySkills = skills?.[skillCategory] || [];
      if (!categorySkills?.includes(newSkill?.trim())) {
        onChange({
          ...skills,
          [skillCategory]: [...categorySkills, newSkill?.trim()]
        });
        setNewSkill('');
      }
    }
  };

  const removeSkill = (category, skillToRemove) => {
    onChange({
      ...skills,
      [category]: skills?.[category]?.filter(skill => skill !== skillToRemove)
    });
  };

  const addSuggestedSkill = (category, skill) => {
    const categorySkills = skills?.[category] || [];
    if (!categorySkills?.includes(skill)) {
      onChange({
        ...skills,
        [category]: [...categorySkills, skill]
      });
    }
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="bg-card rounded-lg p-4 md:p-6 space-y-4">
        <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground">
          Add Skills
        </h3>
        
        <div className="flex flex-col md:flex-row gap-3">
          <select
            value={skillCategory}
            onChange={(e) => setSkillCategory(e?.target?.value)}
            className="px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          >
            {categories?.map(cat => (
              <option key={cat?.value} value={cat?.value}>{cat?.label}</option>
            ))}
          </select>
          
          <div className="flex-1 flex gap-2">
            <Input
              type="text"
              placeholder="Enter a skill..."
              value={newSkill}
              onChange={(e) => setNewSkill(e?.target?.value)}
              onKeyPress={(e) => e?.key === 'Enter' && addSkill()}
              className="flex-1"
            />
            <Button
              variant="default"
              size="default"
              onClick={addSkill}
              iconName="Plus"
            >
              Add
            </Button>
          </div>
        </div>

        <div>
          <p className="font-caption text-sm text-muted-foreground mb-3">
            Suggested skills for {categories?.find(c => c?.value === skillCategory)?.label}:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedSkills?.[skillCategory]?.map(skill => (
              <button
                key={skill}
                onClick={() => addSuggestedSkill(skillCategory, skill)}
                className="px-3 py-1.5 rounded-lg bg-muted text-foreground font-caption text-xs md:text-sm hover:bg-primary hover:text-primary-foreground transition-smooth"
                disabled={skills?.[skillCategory]?.includes(skill)}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>
      {categories?.map(category => {
        const categorySkills = skills?.[category?.value] || [];
        if (categorySkills?.length === 0) return null;

        return (
          <div key={category?.value} className="bg-muted rounded-lg p-4 md:p-6">
            <h4 className="font-heading text-base md:text-lg font-semibold text-foreground mb-4">
              {category?.label}
            </h4>
            <div className="flex flex-wrap gap-2">
              {categorySkills?.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground font-caption text-sm"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => removeSkill(category?.value, skill)}
                    className="hover:opacity-70 transition-smooth"
                  >
                    <Icon name="X" size={14} color="currentColor" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {Object.values(skills)?.every(arr => arr?.length === 0) && (
        <div className="text-center py-8">
          <Icon name="Lightbulb" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="font-body text-muted-foreground">
            Start adding your skills to showcase your expertise
          </p>
        </div>
      )}
    </div>
  );
};

export default SkillsForm;