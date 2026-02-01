import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';


const WorkExperienceForm = ({ experiences, onChange, errors }) => {
  const addExperience = () => {
    onChange([
      ...experiences,
      {
        id: Date.now(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
        achievements: ['']
      }
    ]);
  };

  const removeExperience = (id) => {
    onChange(experiences?.filter(exp => exp?.id !== id));
  };

  const updateExperience = (id, field, value) => {
    onChange(experiences?.map(exp => 
      exp?.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const addAchievement = (expId) => {
    onChange(experiences?.map(exp => 
      exp?.id === expId 
        ? { ...exp, achievements: [...exp?.achievements, ''] }
        : exp
    ));
  };

  const updateAchievement = (expId, index, value) => {
    onChange(experiences?.map(exp => 
      exp?.id === expId 
        ? { 
            ...exp, 
            achievements: exp?.achievements?.map((ach, i) => i === index ? value : ach)
          }
        : exp
    ));
  };

  const removeAchievement = (expId, index) => {
    onChange(experiences?.map(exp => 
      exp?.id === expId 
        ? { 
            ...exp, 
            achievements: exp?.achievements?.filter((_, i) => i !== index)
          }
        : exp
    ));
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {experiences?.map((exp, expIndex) => (
        <div key={exp?.id} className="bg-muted rounded-lg p-4 md:p-6 space-y-4 md:space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground">
              Experience {expIndex + 1}
            </h3>
            {experiences?.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeExperience(exp?.id)}
                iconName="Trash2"
                iconPosition="left"
              >
                Remove
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Input
              label="Company Name"
              type="text"
              placeholder="Tech Corp Inc."
              value={exp?.company}
              onChange={(e) => updateExperience(exp?.id, 'company', e?.target?.value)}
              error={errors?.[`experience_${expIndex}_company`]}
              required
            />
            <Input
              label="Position"
              type="text"
              placeholder="Senior Software Engineer"
              value={exp?.position}
              onChange={(e) => updateExperience(exp?.id, 'position', e?.target?.value)}
              error={errors?.[`experience_${expIndex}_position`]}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Input
              label="Start Date"
              type="date"
              value={exp?.startDate}
              onChange={(e) => updateExperience(exp?.id, 'startDate', e?.target?.value)}
              error={errors?.[`experience_${expIndex}_startDate`]}
              required
            />
            <Input
              label="End Date"
              type="date"
              value={exp?.endDate}
              onChange={(e) => updateExperience(exp?.id, 'endDate', e?.target?.value)}
              error={errors?.[`experience_${expIndex}_endDate`]}
              disabled={exp?.current}
              required={!exp?.current}
            />
          </div>

          <Checkbox
            label="I currently work here"
            checked={exp?.current}
            onChange={(e) => updateExperience(exp?.id, 'current', e?.target?.checked)}
          />

          <div>
            <label className="block font-caption text-sm font-medium text-foreground mb-2">
              Job Description
            </label>
            <textarea
              className="w-full min-h-[100px] px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-y"
              placeholder="Describe your role and responsibilities..."
              value={exp?.description}
              onChange={(e) => updateExperience(exp?.id, 'description', e?.target?.value)}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block font-caption text-sm font-medium text-foreground">
                Key Achievements
              </label>
              <Button
                variant="outline"
                size="xs"
                onClick={() => addAchievement(exp?.id)}
                iconName="Plus"
                iconPosition="left"
              >
                Add Achievement
              </Button>
            </div>
            <div className="space-y-3">
              {exp?.achievements?.map((achievement, achIndex) => (
                <div key={achIndex} className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Increased team productivity by 40% through process optimization"
                    value={achievement}
                    onChange={(e) => updateAchievement(exp?.id, achIndex, e?.target?.value)}
                    className="flex-1"
                  />
                  {exp?.achievements?.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeAchievement(exp?.id, achIndex)}
                      iconName="X"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <Button
        variant="outline"
        size="default"
        onClick={addExperience}
        iconName="Plus"
        iconPosition="left"
        fullWidth
      >
        Add Another Experience
      </Button>
    </div>
  );
};

export default WorkExperienceForm;