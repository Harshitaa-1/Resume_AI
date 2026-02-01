import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResumeCard = ({ resume, onDelete, onDuplicate, onDownload }) => {
  const navigate = useNavigate();
  const [showActions, setShowActions] = useState(false);

  const handleEdit = () => {
    navigate('/resume-editor', { state: { resumeId: resume?.id } });
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="bg-card rounded-lg shadow-warm-md hover:shadow-warm-lg transition-smooth overflow-hidden group">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={resume?.thumbnail}
          alt={resume?.thumbnailAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
        
        <div className="absolute top-3 right-3 flex gap-2">
          {resume?.isAtsOptimized && (
            <div className="bg-success text-success-foreground px-2 py-1 rounded text-xs font-caption font-medium">
              ATS Ready
            </div>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-smooth">
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleEdit}
              iconName="Edit"
              iconPosition="left"
              className="flex-1"
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowActions(!showActions)}
              iconName="MoreVertical"
            />
          </div>
        </div>
      </div>
      <div className="p-4 md:p-5 lg:p-6">
        <h3 className="font-heading font-semibold text-lg md:text-xl lg:text-2xl text-foreground mb-2 line-clamp-1">
          {resume?.title}
        </h3>
        
        <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm mb-4">
          <Icon name="Calendar" size={14} />
          <span className="font-caption">Modified {resume?.lastModified}</span>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-caption text-muted-foreground">Optimization Score</span>
            <span className={`text-sm font-caption font-semibold ${getScoreColor(resume?.optimizationScore)}`}>
              {resume?.optimizationScore}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className={`h-full ${getScoreBgColor(resume?.optimizationScore)} transition-all`}
              style={{ width: `${resume?.optimizationScore}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mb-4">
          <Icon name="FileText" size={14} />
          <span className="font-caption">{resume?.template}</span>
        </div>

        {showActions && (
          <div className="flex flex-col gap-2 pt-4 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDuplicate(resume?.id)}
              iconName="Copy"
              iconPosition="left"
              className="justify-start"
            >
              Duplicate
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDownload(resume?.id)}
              iconName="Download"
              iconPosition="left"
              className="justify-start"
            >
              Download PDF
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(resume?.id)}
              iconName="Trash2"
              iconPosition="left"
              className="justify-start text-error hover:text-error"
            >
              Delete
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeCard;