import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AIEnhancementPanel = ({ onGenerate = () => {} }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('suggestions');

  const suggestions = [
    {
      id: 1,
      type: 'content',
      title: 'Strengthen Action Verbs',
      description: 'Replace passive language with strong action verbs to make your achievements more impactful.',
      impact: 'high',
      section: 'Work Experience'
    },
    {
      id: 2,
      type: 'ats',
      title: 'Add Industry Keywords',
      description: 'Include relevant keywords from the job description to improve ATS compatibility.',
      impact: 'high',
      section: 'Skills'
    },
    {
      id: 3,
      type: 'format',
      title: 'Quantify Achievements',
      description: 'Add specific numbers and metrics to demonstrate the impact of your work.',
      impact: 'medium',
      section: 'Work Experience'
    },
    {
      id: 4,
      type: 'content',
      title: 'Expand Project Details',
      description: 'Provide more context about your role and the technologies used in your projects.',
      impact: 'medium',
      section: 'Projects'
    }
  ];

  const atsScore = {
    overall: 78,
    keywords: 85,
    formatting: 90,
    content: 65
  };

  const handleGenerateContent = (section) => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      onGenerate(section);
    }, 2000);
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Icon name="Sparkles" size={20} color="#FFFFFF" />
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground">
            AI Enhancement
          </h3>
          <p className="font-caption text-xs text-muted-foreground">
            Powered by advanced AI
          </p>
        </div>
      </div>
      <div className="flex gap-2 mb-6 border-b border-border">
        <button
          onClick={() => setActiveTab('suggestions')}
          className={`px-4 py-2 font-caption text-sm font-medium transition-colors ${
            activeTab === 'suggestions' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          Suggestions
        </button>
        <button
          onClick={() => setActiveTab('ats')}
          className={`px-4 py-2 font-caption text-sm font-medium transition-colors ${
            activeTab === 'ats' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          ATS Score
        </button>
        <button
          onClick={() => setActiveTab('generate')}
          className={`px-4 py-2 font-caption text-sm font-medium transition-colors ${
            activeTab === 'generate' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          Generate
        </button>
      </div>
      {activeTab === 'suggestions' && (
        <div className="space-y-3">
          {suggestions?.map((suggestion) => (
            <div
              key={suggestion?.id}
              className="p-4 bg-muted/50 rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon
                    name={suggestion?.type === 'ats' ? 'Target' : suggestion?.type === 'format' ? 'Layout' : 'FileText'}
                    size={16}
                    color="var(--color-primary)"
                  />
                  <h4 className="font-caption font-medium text-sm text-foreground">
                    {suggestion?.title}
                  </h4>
                </div>
                <span className={`font-caption text-xs font-medium ${getImpactColor(suggestion?.impact)}`}>
                  {suggestion?.impact?.toUpperCase()}
                </span>
              </div>
              <p className="font-caption text-xs text-muted-foreground mb-3">
                {suggestion?.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-caption text-xs text-muted-foreground">
                  Section: {suggestion?.section}
                </span>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => handleGenerateContent(suggestion?.section)}
                  iconName="Wand2"
                  iconPosition="left"
                >
                  Apply
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 'ats' && (
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4">
              <span className={`font-heading text-3xl font-bold ${getScoreColor(atsScore?.overall)}`}>
                {atsScore?.overall}
              </span>
            </div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
              Overall ATS Score
            </h4>
            <p className="font-caption text-sm text-muted-foreground">
              Your resume is well-optimized for ATS systems
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-caption text-sm text-foreground">Keywords</span>
                <span className={`font-caption text-sm font-medium ${getScoreColor(atsScore?.keywords)}`}>
                  {atsScore?.keywords}%
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                  style={{ width: `${atsScore?.keywords}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-caption text-sm text-foreground">Formatting</span>
                <span className={`font-caption text-sm font-medium ${getScoreColor(atsScore?.formatting)}`}>
                  {atsScore?.formatting}%
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                  style={{ width: `${atsScore?.formatting}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-caption text-sm text-foreground">Content Quality</span>
                <span className={`font-caption text-sm font-medium ${getScoreColor(atsScore?.content)}`}>
                  {atsScore?.content}%
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                  style={{ width: `${atsScore?.content}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
      {activeTab === 'generate' && (
        <div className="space-y-4">
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} color="var(--color-primary)" />
              <div>
                <h4 className="font-caption font-medium text-sm text-foreground mb-1">
                  AI Content Generation
                </h4>
                <p className="font-caption text-xs text-muted-foreground">
                  Select a section to generate AI-powered content suggestions based on your existing information.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleGenerateContent('summary')}
              loading={isGenerating}
              iconName="FileText"
              iconPosition="left"
              fullWidth
            >
              Generate Professional Summary
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleGenerateContent('experience')}
              loading={isGenerating}
              iconName="Briefcase"
              iconPosition="left"
              fullWidth
            >
              Enhance Work Experience
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleGenerateContent('skills')}
              loading={isGenerating}
              iconName="Award"
              iconPosition="left"
              fullWidth
            >
              Suggest Relevant Skills
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleGenerateContent('projects')}
              loading={isGenerating}
              iconName="Code"
              iconPosition="left"
              fullWidth
            >
              Improve Project Descriptions
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIEnhancementPanel;