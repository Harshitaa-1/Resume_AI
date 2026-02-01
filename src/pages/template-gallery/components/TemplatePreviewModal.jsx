import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TemplatePreviewModal = ({ template, onClose, onSelect }) => {
  if (!template) return null;

  const getATSScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-error';
  };

  const getATSScoreBg = (score) => {
    if (score >= 90) return 'bg-success/10';
    if (score >= 75) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-warm-xl border border-border w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
          <div className="flex items-center gap-4">
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-foreground">
              {template?.name}
            </h2>
            <div className={`${getATSScoreBg(template?.atsScore)} ${getATSScoreColor(template?.atsScore)} px-3 py-1 rounded-md text-sm font-caption font-medium flex items-center gap-1`}>
              <Icon name="Target" size={14} color="currentColor" />
              ATS Score: {template?.atsScore}%
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
            aria-label="Close preview"
          >
            <Icon name="X" size={24} color="var(--color-foreground)" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-4">
              <div className="aspect-[3/4] rounded-lg overflow-hidden border border-border bg-muted">
                <Image
                  src={template?.preview}
                  alt={template?.previewAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5]?.map((star) => (
                    <Icon
                      key={star}
                      name="Star"
                      size={16}
                      color={star <= template?.rating ? "var(--color-warning)" : "var(--color-muted)"}
                      className={star <= template?.rating ? "fill-current" : ""}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2 font-caption">
                    {template?.rating}.0 ({template?.downloads} downloads)
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  Description
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {template?.description}
                </p>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                  Template Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Icon name="Palette" size={20} color="var(--color-primary)" />
                    <div>
                      <p className="text-sm font-caption font-medium text-foreground">
                        Design Style
                      </p>
                      <p className="text-sm text-muted-foreground capitalize">
                        {template?.style}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Icon name="Briefcase" size={20} color="var(--color-primary)" />
                    <div>
                      <p className="text-sm font-caption font-medium text-foreground">
                        Best For Industries
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {template?.industries?.join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Icon name="Target" size={20} color="var(--color-primary)" />
                    <div>
                      <p className="text-sm font-caption font-medium text-foreground">
                        ATS Compatibility
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {template?.atsScore}% - {template?.atsScore >= 90 ? 'Excellent' : template?.atsScore >= 75 ? 'Good' : 'Fair'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {template?.features?.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Icon name="Check" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border">
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  onClick={() => onSelect(template)}
                  iconName="Check"
                  iconPosition="left"
                >
                  Use This Template
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePreviewModal;