import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const EducationForm = ({ education, onChange, errors }) => {
  const addEducation = () => {
    onChange([
      ...education,
      {
        id: Date.now(),
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        current: false,
        gpa: '',
        achievements: ''
      }
    ]);
  };

  const removeEducation = (id) => {
    onChange(education?.filter(edu => edu?.id !== id));
  };

  const updateEducation = (id, field, value) => {
    onChange(education?.map(edu => 
      edu?.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {education?.map((edu, eduIndex) => (
        <div key={edu?.id} className="bg-muted rounded-lg p-4 md:p-6 space-y-4 md:space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground">
              Education {eduIndex + 1}
            </h3>
            {education?.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeEducation(edu?.id)}
                iconName="Trash2"
                iconPosition="left"
              >
                Remove
              </Button>
            )}
          </div>

          <Input
            label="Institution Name"
            type="text"
            placeholder="University of California, Berkeley"
            value={edu?.institution}
            onChange={(e) => updateEducation(edu?.id, 'institution', e?.target?.value)}
            error={errors?.[`education_${eduIndex}_institution`]}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Input
              label="Degree"
              type="text"
              placeholder="Bachelor of Science"
              value={edu?.degree}
              onChange={(e) => updateEducation(edu?.id, 'degree', e?.target?.value)}
              error={errors?.[`education_${eduIndex}_degree`]}
              required
            />
            <Input
              label="Field of Study"
              type="text"
              placeholder="Computer Science"
              value={edu?.field}
              onChange={(e) => updateEducation(edu?.id, 'field', e?.target?.value)}
              error={errors?.[`education_${eduIndex}_field`]}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Input
              label="Start Date"
              type="date"
              value={edu?.startDate}
              onChange={(e) => updateEducation(edu?.id, 'startDate', e?.target?.value)}
              error={errors?.[`education_${eduIndex}_startDate`]}
              required
            />
            <Input
              label="End Date"
              type="date"
              value={edu?.endDate}
              onChange={(e) => updateEducation(edu?.id, 'endDate', e?.target?.value)}
              error={errors?.[`education_${eduIndex}_endDate`]}
              disabled={edu?.current}
              required={!edu?.current}
            />
          </div>

          <Checkbox
            label="I am currently studying here"
            checked={edu?.current}
            onChange={(e) => updateEducation(edu?.id, 'current', e?.target?.checked)}
          />

          <Input
            label="GPA (Optional)"
            type="text"
            placeholder="3.8/4.0"
            value={edu?.gpa}
            onChange={(e) => updateEducation(edu?.id, 'gpa', e?.target?.value)}
            description="Include if 3.5 or higher"
          />

          <div>
            <label className="block font-caption text-sm font-medium text-foreground mb-2">
              Achievements & Activities (Optional)
            </label>
            <textarea
              className="w-full min-h-[80px] px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-y"
              placeholder="Dean's List, Student Government President, Research Assistant..."
              value={edu?.achievements}
              onChange={(e) => updateEducation(edu?.id, 'achievements', e?.target?.value)}
            />
          </div>
        </div>
      ))}
      <Button
        variant="outline"
        size="default"
        onClick={addEducation}
        iconName="Plus"
        iconPosition="left"
        fullWidth
      >
        Add Another Education
      </Button>
    </div>
  );
};

export default EducationForm;