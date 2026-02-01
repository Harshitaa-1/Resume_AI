import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TemplateSelector = ({ selectedTemplate, onTemplateSelect }) => {
  const templates = [
  {
    id: 'modern',
    name: 'Modern Professional',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ca3c7ed0-1764763001701.png",
    imageAlt: 'Clean modern resume template with minimalist design featuring bold headers and organized sections on white background',
    atsScore: 95,
    description: 'Clean and contemporary design perfect for tech and creative roles'
  },
  {
    id: 'classic',
    name: 'Classic Executive',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_161f4558e-1768113340628.png",
    imageAlt: 'Traditional professional resume template with formal layout and serif fonts on cream colored paper',
    atsScore: 98,
    description: 'Traditional format ideal for corporate and executive positions'
  },
  {
    id: 'creative',
    name: 'Creative Designer',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19cebb2a9-1764674837286.png",
    imageAlt: 'Colorful creative resume template with artistic elements and modern typography on light background',
    atsScore: 88,
    description: 'Bold and artistic layout for designers and creative professionals'
  },
  {
    id: 'minimal',
    name: 'Minimal Clean',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a18143e7-1766972337372.png",
    imageAlt: 'Ultra minimal resume template with simple lines and maximum white space on pristine white background',
    atsScore: 92,
    description: 'Minimalist approach focusing on content clarity and readability'
  }];


  return (
    <div className="space-y-4 md:space-y-6">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3">
          Choose Your Template
        </h2>
        <p className="font-body text-sm md:text-base text-muted-foreground">
          Select a professional template optimized for ATS systems
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {templates?.map((template) =>
        <div
          key={template?.id}
          onClick={() => onTemplateSelect(template?.id)}
          className={`
              relative cursor-pointer rounded-lg overflow-hidden transition-smooth
              ${selectedTemplate === template?.id ?
          'ring-4 ring-primary shadow-warm-lg' :
          'ring-1 ring-border hover:ring-2 hover:ring-primary/50 shadow-warm-md'}
            `
          }>

            <div className="aspect-[3/4] overflow-hidden bg-muted">
              <Image
              src={template?.image}
              alt={template?.imageAlt}
              className="w-full h-full object-cover" />

            </div>

            <div className="absolute top-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-success text-success-foreground">
              <Icon name="CheckCircle" size={14} color="currentColor" />
              <span className="font-caption text-xs font-medium">
                ATS {template?.atsScore}%
              </span>
            </div>

            {selectedTemplate === template?.id &&
          <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                <Icon name="Check" size={18} color="currentColor" />
              </div>
          }

            <div className="p-4 bg-card">
              <h3 className="font-heading text-base md:text-lg font-semibold text-foreground mb-1">
                {template?.name}
              </h3>
              <p className="font-body text-xs md:text-sm text-muted-foreground line-clamp-2">
                {template?.description}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>);

};

export default TemplateSelector;