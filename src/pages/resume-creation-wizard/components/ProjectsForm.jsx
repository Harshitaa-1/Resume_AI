import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const ProjectsForm = ({ projects, onChange, errors }) => {
  const addProject = () => {
    onChange([
      ...projects,
      {
        id: Date.now(),
        name: '',
        role: '',
        startDate: '',
        endDate: '',
        description: '',
        technologies: '',
        link: ''
      }
    ]);
  };

  const removeProject = (id) => {
    onChange(projects?.filter(proj => proj?.id !== id));
  };

  const updateProject = (id, field, value) => {
    onChange(projects?.map(proj => 
      proj?.id === id ? { ...proj, [field]: value } : proj
    ));
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {projects?.map((project, projIndex) => (
        <div key={project?.id} className="bg-muted rounded-lg p-4 md:p-6 space-y-4 md:space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground">
              Project {projIndex + 1}
            </h3>
            {projects?.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeProject(project?.id)}
                iconName="Trash2"
                iconPosition="left"
              >
                Remove
              </Button>
            )}
          </div>

          <Input
            label="Project Name"
            type="text"
            placeholder="E-commerce Platform Redesign"
            value={project?.name}
            onChange={(e) => updateProject(project?.id, 'name', e?.target?.value)}
            error={errors?.[`project_${projIndex}_name`]}
            required
          />

          <Input
            label="Your Role"
            type="text"
            placeholder="Lead Developer"
            value={project?.role}
            onChange={(e) => updateProject(project?.id, 'role', e?.target?.value)}
            error={errors?.[`project_${projIndex}_role`]}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Input
              label="Start Date"
              type="date"
              value={project?.startDate}
              onChange={(e) => updateProject(project?.id, 'startDate', e?.target?.value)}
              error={errors?.[`project_${projIndex}_startDate`]}
              required
            />
            <Input
              label="End Date"
              type="date"
              value={project?.endDate}
              onChange={(e) => updateProject(project?.id, 'endDate', e?.target?.value)}
              error={errors?.[`project_${projIndex}_endDate`]}
              required
            />
          </div>

          <div>
            <label className="block font-caption text-sm font-medium text-foreground mb-2">
              Project Description
            </label>
            <textarea
              className="w-full min-h-[100px] px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-y"
              placeholder="Describe the project, your contributions, and the impact..."
              value={project?.description}
              onChange={(e) => updateProject(project?.id, 'description', e?.target?.value)}
            />
          </div>

          <Input
            label="Technologies Used"
            type="text"
            placeholder="React, Node.js, MongoDB, AWS"
            value={project?.technologies}
            onChange={(e) => updateProject(project?.id, 'technologies', e?.target?.value)}
            description="Separate technologies with commas"
            required
          />

          <Input
            label="Project Link (Optional)"
            type="url"
            placeholder="https://github.com/username/project"
            value={project?.link}
            onChange={(e) => updateProject(project?.id, 'link', e?.target?.value)}
            description="GitHub, live demo, or portfolio link"
          />
        </div>
      ))}
      <Button
        variant="outline"
        size="default"
        onClick={addProject}
        iconName="Plus"
        iconPosition="left"
        fullWidth
      >
        Add Another Project
      </Button>
    </div>
  );
};

export default ProjectsForm;