import React from 'react';
import Button from './Button';
import Icon from '../AppIcon';

const ContextualActionBar = ({ 
  context = 'editor',
  onSave = () => {},
  onExport = () => {},
  onAIGenerate = () => {},
  onPreview = () => {},
  onBack = () => {},
  saveStatus = 'saved',
  isGenerating = false,
  showAIActions = true,
  showExportActions = true
}) => {
  const getStatusText = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Saving...';
      case 'saved':
        return 'All changes saved';
      case 'unsaved':
        return 'Unsaved changes';
      case 'error':
        return 'Save failed';
      default:
        return '';
    }
  };

  const getStatusIcon = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Loader';
      case 'saved':
        return 'Check';
      case 'unsaved':
        return 'AlertCircle';
      case 'error':
        return 'XCircle';
      default:
        return 'Check';
    }
  };

  const getStatusColor = () => {
    switch (saveStatus) {
      case 'saving':
        return 'var(--color-muted-foreground)';
      case 'saved':
        return 'var(--color-success)';
      case 'unsaved':
        return 'var(--color-warning)';
      case 'error':
        return 'var(--color-error)';
      default:
        return 'var(--color-success)';
    }
  };

  return (
    <div className="contextual-action-bar">
      <div className="contextual-action-bar-content">
        <div className="contextual-action-group">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Back
          </Button>

          <div className="hidden md:flex items-center gap-2 ml-4">
            <Icon 
              name={getStatusIcon()} 
              size={16} 
              color={getStatusColor()}
              className={saveStatus === 'saving' ? 'animate-spin' : ''}
            />
            <span className="font-caption text-sm" style={{ color: getStatusColor() }}>
              {getStatusText()}
            </span>
          </div>
        </div>

        <div className="contextual-action-group">
          {showAIActions && (
            <Button
              variant="outline"
              size="sm"
              onClick={onAIGenerate}
              loading={isGenerating}
              iconName="Sparkles"
              iconPosition="left"
            >
              AI Generate
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={onPreview}
            iconName="Eye"
            iconPosition="left"
            className="hidden md:flex"
          >
            Preview
          </Button>

          {showExportActions && (
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              iconName="Download"
              iconPosition="left"
              className="hidden md:flex"
            >
              Export
            </Button>
          )}

          <Button
            variant="default"
            size="sm"
            onClick={onSave}
            iconName="Save"
            iconPosition="left"
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContextualActionBar;