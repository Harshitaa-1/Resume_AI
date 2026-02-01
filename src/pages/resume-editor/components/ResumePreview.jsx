import React, { useState } from 'react';

import Icon from '../../../components/AppIcon';


const ResumePreview = ({ 
  resumeData = {},
  currentTemplate = 'modern',
  onTemplateChange = () => {}
}) => {
  const [previewScale, setPreviewScale] = useState(100);

  const templates = [
    { id: 'modern', name: 'Modern', icon: 'Layout' },
    { id: 'classic', name: 'Classic', icon: 'FileText' },
    { id: 'creative', name: 'Creative', icon: 'Palette' },
    { id: 'minimal', name: 'Minimal', icon: 'Minus' }
  ];

  const handleZoomIn = () => {
    setPreviewScale(Math.min(previewScale + 10, 150));
  };

  const handleZoomOut = () => {
    setPreviewScale(Math.max(previewScale - 10, 50));
  };

  const handleResetZoom = () => {
    setPreviewScale(100);
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            Live Preview
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={handleZoomOut}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Zoom out"
            >
              <Icon name="ZoomOut" size={16} color="var(--color-muted-foreground)" />
            </button>
            <span className="font-caption text-sm text-muted-foreground min-w-[60px] text-center">
              {previewScale}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Zoom in"
            >
              <Icon name="ZoomIn" size={16} color="var(--color-muted-foreground)" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Reset zoom"
            >
              <Icon name="Maximize2" size={16} color="var(--color-muted-foreground)" />
            </button>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {templates?.map((template) => (
            <button
              key={template?.id}
              onClick={() => onTemplateChange(template?.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-caption text-sm font-medium transition-colors flex-shrink-0 ${
                currentTemplate === template?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name={template?.icon} size={16} />
              {template?.name}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 bg-muted/30">
        <div
          className="bg-white mx-auto shadow-lg transition-transform"
          style={{
            width: '210mm',
            minHeight: '297mm',
            transform: `scale(${previewScale / 100})`,
            transformOrigin: 'top center'
          }}
        >
          <div className="p-12">
            <div className="mb-8">
              <h1 className="font-heading text-4xl font-bold text-gray-900 mb-2">
                {resumeData?.personalInfo?.fullName || 'Your Name'}
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                {resumeData?.personalInfo?.title || 'Professional Title'}
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                {resumeData?.personalInfo?.email && (
                  <div className="flex items-center gap-2">
                    <Icon name="Mail" size={14} color="#4B5563" />
                    <span>{resumeData?.personalInfo?.email}</span>
                  </div>
                )}
                {resumeData?.personalInfo?.phone && (
                  <div className="flex items-center gap-2">
                    <Icon name="Phone" size={14} color="#4B5563" />
                    <span>{resumeData?.personalInfo?.phone}</span>
                  </div>
                )}
                {resumeData?.personalInfo?.location && (
                  <div className="flex items-center gap-2">
                    <Icon name="MapPin" size={14} color="#4B5563" />
                    <span>{resumeData?.personalInfo?.location}</span>
                  </div>
                )}
                {resumeData?.personalInfo?.linkedin && (
                  <div className="flex items-center gap-2">
                    <Icon name="Linkedin" size={14} color="#4B5563" />
                    <span>{resumeData?.personalInfo?.linkedin}</span>
                  </div>
                )}
              </div>
            </div>

            {resumeData?.personalInfo?.summary && (
              <div className="mb-8">
                <h2 className="font-heading text-xl font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">
                  Professional Summary
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {resumeData?.personalInfo?.summary}
                </p>
              </div>
            )}

            {resumeData?.workExperience?.length > 0 && (
              <div className="mb-8">
                <h2 className="font-heading text-xl font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">
                  Work Experience
                </h2>
                <div className="space-y-4">
                  {resumeData?.workExperience?.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{exp?.position}</h3>
                          <p className="text-sm text-gray-600">{exp?.company}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">
                            {exp?.startDate} - {exp?.current ? 'Present' : exp?.endDate}
                          </p>
                          <p className="text-sm text-gray-500">{exp?.location}</p>
                        </div>
                      </div>
                      {exp?.description && (
                        <p className="text-sm text-gray-700 mb-2">{exp?.description}</p>
                      )}
                      {exp?.achievements?.length > 0 && (
                        <ul className="list-disc list-inside space-y-1">
                          {exp?.achievements?.map((achievement, achIndex) => (
                            achievement && (
                              <li key={achIndex} className="text-sm text-gray-700">
                                {achievement}
                              </li>
                            )
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resumeData?.education?.length > 0 && (
              <div className="mb-8">
                <h2 className="font-heading text-xl font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">
                  Education
                </h2>
                <div className="space-y-4">
                  {resumeData?.education?.map((edu, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{edu?.degree}</h3>
                          <p className="text-sm text-gray-600">{edu?.institution}</p>
                          {edu?.field && (
                            <p className="text-sm text-gray-600">Field: {edu?.field}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">
                            {edu?.startDate} - {edu?.current ? 'Present' : edu?.endDate}
                          </p>
                          {edu?.gpa && (
                            <p className="text-sm text-gray-500">GPA: {edu?.gpa}</p>
                          )}
                        </div>
                      </div>
                      {edu?.achievements?.length > 0 && (
                        <ul className="list-disc list-inside space-y-1">
                          {edu?.achievements?.map((achievement, achIndex) => (
                            achievement && (
                              <li key={achIndex} className="text-sm text-gray-700">
                                {achievement}
                              </li>
                            )
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resumeData?.skills?.length > 0 && (
              <div className="mb-8">
                <h2 className="font-heading text-xl font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">
                  Skills
                </h2>
                <div className="space-y-3">
                  {resumeData?.skills?.map((skillCat, index) => (
                    <div key={index}>
                      <h3 className="font-semibold text-gray-900 text-sm mb-2">
                        {skillCat?.category?.charAt(0)?.toUpperCase() + skillCat?.category?.slice(1)}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {skillCat?.items?.map((skill, skillIndex) => (
                          skill && (
                            <span
                              key={skillIndex}
                              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                            >
                              {skill}
                            </span>
                          )
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resumeData?.projects?.length > 0 && (
              <div className="mb-8">
                <h2 className="font-heading text-xl font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-gray-900">
                  Projects
                </h2>
                <div className="space-y-4">
                  {resumeData?.projects?.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{project?.name}</h3>
                          <p className="text-sm text-gray-600">{project?.role}</p>
                        </div>
                        <p className="text-sm text-gray-600">{project?.duration}</p>
                      </div>
                      {project?.technologies && (
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Technologies:</span> {project?.technologies}
                        </p>
                      )}
                      {project?.description && (
                        <p className="text-sm text-gray-700 mb-2">{project?.description}</p>
                      )}
                      {project?.achievements?.length > 0 && (
                        <ul className="list-disc list-inside space-y-1">
                          {project?.achievements?.map((achievement, achIndex) => (
                            achievement && (
                              <li key={achIndex} className="text-sm text-gray-700">
                                {achievement}
                              </li>
                            )
                          ))}
                        </ul>
                      )}
                      {project?.link && (
                        <p className="text-sm text-blue-600 mt-2">{project?.link}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;