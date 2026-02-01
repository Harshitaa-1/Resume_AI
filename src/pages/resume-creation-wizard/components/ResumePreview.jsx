import React from 'react';
import Icon from '../../../components/AppIcon';

const ResumePreview = ({ formData, selectedTemplate }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const renderPersonalInfo = () => (
    <div className="mb-6 pb-6 border-b border-border">
      <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2">
        {formData?.personalInfo?.firstName || 'Your'} {formData?.personalInfo?.lastName || 'Name'}
      </h1>
      {formData?.personalInfo?.title && (
        <p className="font-body text-base md:text-lg text-primary mb-3">
          {formData?.personalInfo?.title}
        </p>
      )}
      <div className="flex flex-wrap gap-3 text-xs md:text-sm text-muted-foreground">
        {formData?.personalInfo?.email && (
          <div className="flex items-center gap-1.5">
            <Icon name="Mail" size={14} color="currentColor" />
            <span>{formData?.personalInfo?.email}</span>
          </div>
        )}
        {formData?.personalInfo?.phone && (
          <div className="flex items-center gap-1.5">
            <Icon name="Phone" size={14} color="currentColor" />
            <span>{formData?.personalInfo?.phone}</span>
          </div>
        )}
        {(formData?.personalInfo?.city || formData?.personalInfo?.state) && (
          <div className="flex items-center gap-1.5">
            <Icon name="MapPin" size={14} color="currentColor" />
            <span>{formData?.personalInfo?.city}{formData?.personalInfo?.city && formData?.personalInfo?.state && ', '}{formData?.personalInfo?.state}</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderExperience = () => {
    if (!formData?.experience || formData?.experience?.length === 0) return null;
    
    return (
      <div className="mb-6">
        <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Briefcase" size={20} color="var(--color-primary)" />
          Work Experience
        </h2>
        <div className="space-y-4">
          {formData?.experience?.map((exp) => (
            <div key={exp?.id} className="pl-4 border-l-2 border-primary/30">
              <h3 className="font-heading text-base font-semibold text-foreground">
                {exp?.position || 'Position'}
              </h3>
              <p className="font-body text-sm text-primary mb-1">
                {exp?.company || 'Company Name'}
              </p>
              <p className="font-caption text-xs text-muted-foreground mb-2">
                {formatDate(exp?.startDate)} - {exp?.current ? 'Present' : formatDate(exp?.endDate)}
              </p>
              {exp?.description && (
                <p className="font-body text-sm text-foreground mb-2">
                  {exp?.description}
                </p>
              )}
              {exp?.achievements && exp?.achievements?.length > 0 && exp?.achievements?.[0] && (
                <ul className="list-disc list-inside space-y-1">
                  {exp?.achievements?.filter(ach => ach?.trim())?.map((achievement, idx) => (
                    <li key={idx} className="font-body text-xs md:text-sm text-foreground">
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderEducation = () => {
    if (!formData?.education || formData?.education?.length === 0) return null;
    
    return (
      <div className="mb-6">
        <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="GraduationCap" size={20} color="var(--color-primary)" />
          Education
        </h2>
        <div className="space-y-4">
          {formData?.education?.map((edu) => (
            <div key={edu?.id} className="pl-4 border-l-2 border-primary/30">
              <h3 className="font-heading text-base font-semibold text-foreground">
                {edu?.degree || 'Degree'} in {edu?.field || 'Field of Study'}
              </h3>
              <p className="font-body text-sm text-primary mb-1">
                {edu?.institution || 'Institution Name'}
              </p>
              <p className="font-caption text-xs text-muted-foreground mb-2">
                {formatDate(edu?.startDate)} - {edu?.current ? 'Present' : formatDate(edu?.endDate)}
              </p>
              {edu?.gpa && (
                <p className="font-body text-sm text-foreground">
                  GPA: {edu?.gpa}
                </p>
              )}
              {edu?.achievements && (
                <p className="font-body text-sm text-foreground mt-1">
                  {edu?.achievements}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderSkills = () => {
    if (!formData?.skills) return null;
    
    const hasSkills = Object.values(formData?.skills)?.some(arr => arr && arr?.length > 0);
    if (!hasSkills) return null;

    return (
      <div className="mb-6">
        <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Lightbulb" size={20} color="var(--color-primary)" />
          Skills
        </h2>
        <div className="space-y-3">
          {Object.entries(formData?.skills)?.map(([category, skills]) => {
            if (!skills || skills?.length === 0) return null;
            
            const categoryLabels = {
              technical: 'Technical Skills',
              soft: 'Soft Skills',
              languages: 'Languages',
              tools: 'Tools & Technologies'
            };

            return (
              <div key={category}>
                <h4 className="font-caption text-sm font-medium text-muted-foreground mb-2">
                  {categoryLabels?.[category]}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills?.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-primary/10 text-primary font-caption text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderProjects = () => {
    if (!formData?.projects || formData?.projects?.length === 0) return null;
    
    return (
      <div className="mb-6">
        <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="FolderGit2" size={20} color="var(--color-primary)" />
          Projects
        </h2>
        <div className="space-y-4">
          {formData?.projects?.map((project) => (
            <div key={project?.id} className="pl-4 border-l-2 border-primary/30">
              <h3 className="font-heading text-base font-semibold text-foreground">
                {project?.name || 'Project Name'}
              </h3>
              <p className="font-body text-sm text-primary mb-1">
                {project?.role || 'Role'}
              </p>
              <p className="font-caption text-xs text-muted-foreground mb-2">
                {formatDate(project?.startDate)} - {formatDate(project?.endDate)}
              </p>
              {project?.description && (
                <p className="font-body text-sm text-foreground mb-2">
                  {project?.description}
                </p>
              )}
              {project?.technologies && (
                <p className="font-caption text-xs text-muted-foreground">
                  Technologies: {project?.technologies}
                </p>
              )}
              {project?.link && (
                <a
                  href={project?.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-caption text-xs text-primary hover:underline mt-1"
                >
                  <Icon name="ExternalLink" size={12} color="currentColor" />
                  View Project
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-background rounded-lg shadow-warm-lg p-6 md:p-8 lg:p-10 min-h-[600px]">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-heading text-xl md:text-2xl font-semibold text-foreground">
          Live Preview
        </h3>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-success/10 text-success">
          <Icon name="Eye" size={16} color="currentColor" />
          <span className="font-caption text-xs font-medium">Real-time</span>
        </div>
      </div>
      <div className="prose prose-sm md:prose-base max-w-none">
        {renderPersonalInfo()}
        {renderExperience()}
        {renderEducation()}
        {renderSkills()}
        {renderProjects()}

        {!formData?.personalInfo?.firstName && !formData?.experience?.length && (
          <div className="text-center py-12">
            <Icon name="FileText" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-4 opacity-50" />
            <p className="font-body text-muted-foreground">
              Your resume preview will appear here as you fill in the information
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumePreview;