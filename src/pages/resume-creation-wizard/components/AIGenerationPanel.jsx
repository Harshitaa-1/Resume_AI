import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

import Icon from '../../../components/AppIcon';

const AIGenerationPanel = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [generationType, setGenerationType] = useState('experience');

  const generationTypes = [
    { value: 'experience', label: 'Work Experience', icon: 'Briefcase' },
    { value: 'summary', label: 'Professional Summary', icon: 'FileText' },
    { value: 'achievements', label: 'Key Achievements', icon: 'Award' },
    { value: 'skills', label: 'Skills Description', icon: 'Lightbulb' }
  ];

  const examplePrompts = {
    experience: "Senior Software Engineer at Tech Corp, led team of 5 developers, implemented microservices architecture",
    summary: "10 years experience in full-stack development, specialized in React and Node.js, passionate about clean code",
    achievements: "Reduced deployment time by 60%, mentored 3 junior developers, implemented CI/CD pipeline",
    skills: "Expert in JavaScript, React, Node.js, AWS, Docker, experienced with agile methodologies"
  };

  const handleGenerate = () => {
    if (prompt?.trim()) {
      onGenerate(generationType, prompt);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
          <Icon name="Sparkles" size={24} color="currentColor" />
        </div>
        <div>
          <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground">
            AI Content Generator
          </h3>
          <p className="font-body text-xs md:text-sm text-muted-foreground">
            Let AI help you write professional content
          </p>
        </div>
      </div>
      <div>
        <label className="block font-caption text-sm font-medium text-foreground mb-3">
          What would you like to generate?
        </label>
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          {generationTypes?.map((type) => (
            <button
              key={type?.value}
              onClick={() => setGenerationType(type?.value)}
              className={`
                flex items-center gap-2 px-3 py-2.5 md:px-4 md:py-3 rounded-lg font-caption text-xs md:text-sm transition-smooth
                ${generationType === type?.value
                  ? 'bg-primary text-primary-foreground shadow-warm-md'
                  : 'bg-card text-foreground hover:bg-muted'
                }
              `}
            >
              <Icon name={type?.icon} size={16} color="currentColor" />
              <span className="hidden md:inline">{type?.label}</span>
              <span className="md:hidden">{type?.label?.split(' ')?.[0]}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block font-caption text-sm font-medium text-foreground mb-2">
          Describe your experience or skills
        </label>
        <textarea
          className="w-full min-h-[120px] px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-y"
          placeholder={examplePrompts?.[generationType]}
          value={prompt}
          onChange={(e) => setPrompt(e?.target?.value)}
        />
        <p className="mt-2 font-caption text-xs text-muted-foreground">
          Tip: Be specific about your role, responsibilities, and achievements for better results
        </p>
      </div>
      <Button
        variant="default"
        size="lg"
        onClick={handleGenerate}
        loading={isGenerating}
        disabled={!prompt?.trim() || isGenerating}
        iconName="Sparkles"
        iconPosition="left"
        fullWidth
      >
        {isGenerating ? 'Generating...' : 'Generate with AI'}
      </Button>
      {isGenerating && (
        <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20">
          <Icon name="Loader" size={20} color="var(--color-primary)" className="animate-spin" />
          <p className="font-caption text-sm text-primary">
            AI is crafting professional content for you...
          </p>
        </div>
      )}
    </div>
  );
};

export default AIGenerationPanel;