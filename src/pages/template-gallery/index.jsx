import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterSection from './components/FilterSection';
import FeaturedSection from './components/FeaturedSection';
import TemplateCard from './components/TemplateCard';
import TemplatePreviewModal from './components/TemplatePreviewModal';

const TemplateGallery = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedATSLevel, setSelectedATSLevel] = useState('all');
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const mockUser = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com"
  };

  const templates = [
  {
    id: 1,
    name: "Modern Professional",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_1e9b92225-1769173122087.png",
    previewAlt: "Clean modern resume template with blue accent colors featuring organized sections for professional experience and skills on white background",
    description: "Clean and contemporary design perfect for tech professionals and modern industries. Features clear section hierarchy and optimal white space.",
    style: "modern",
    industries: ["Technology", "Business", "Marketing"],
    atsScore: 95,
    rating: 5,
    downloads: 12847,
    isFeatured: true,
    isNew: false,
    features: [
    "ATS-optimized formatting",
    "Clean typography with excellent readability",
    "Professional color scheme",
    "Optimized for single-page layout"]

  },
  {
    id: 2,
    name: "Executive Classic",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_161f4558e-1768113340628.png",
    previewAlt: "Traditional executive resume template with serif fonts and formal layout displaying career achievements and leadership experience in elegant black text",
    description: "Timeless design for senior-level positions and traditional industries. Emphasizes experience and achievements with sophisticated styling.",
    style: "executive",
    industries: ["Finance", "Legal", "Consulting"],
    atsScore: 92,
    rating: 5,
    downloads: 9234,
    isFeatured: true,
    isNew: false,
    features: [
    "Traditional professional appearance",
    "Emphasis on career progression",
    "Sophisticated typography",
    "Ideal for senior positions"]

  },
  {
    id: 3,
    name: "Creative Portfolio",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_19cebb2a9-1764674837286.png",
    previewAlt: "Vibrant creative resume template with colorful design elements and portfolio sections showcasing artistic work and creative projects with modern layout",
    description: "Bold and innovative design for creative professionals. Showcases personality while maintaining professional standards and readability.",
    style: "creative",
    industries: ["Design", "Marketing", "Media"],
    atsScore: 78,
    rating: 4,
    downloads: 7891,
    isFeatured: true,
    isNew: true,
    features: [
    "Eye-catching visual design",
    "Portfolio integration ready",
    "Unique layout structure",
    "Perfect for creative roles"]

  },
  {
    id: 4,
    name: "Tech Minimalist",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_164751714-1766498173026.png",
    previewAlt: "Minimalist tech resume template with clean lines and monochrome color scheme highlighting technical skills and programming experience in structured format",
    description: "Streamlined design focusing on technical skills and achievements. Perfect for software engineers and IT professionals seeking clarity.",
    style: "modern",
    industries: ["Technology", "Engineering", "Data Science"],
    atsScore: 96,
    rating: 5,
    downloads: 15632,
    isFeatured: true,
    isNew: false,
    features: [
    "Technical skills emphasis",
    "Clean code-like structure",
    "Excellent ATS compatibility",
    "Optimized for tech roles"]

  },
  {
    id: 5,
    name: "Business Professional",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_1c6f823b6-1764665682242.png",
    previewAlt: "Professional business resume template with corporate styling featuring organized sections for work history and achievements in navy blue and white color scheme",
    description: "Versatile template suitable for various business roles. Balances professionalism with modern design elements for broad appeal.",
    style: "classic",
    industries: ["Business", "Sales", "Management"],
    atsScore: 89,
    rating: 4,
    downloads: 11245,
    isFeatured: false,
    isNew: false,
    features: [
    "Versatile for multiple industries",
    "Professional appearance",
    "Clear section organization",
    "Strong ATS performance"]

  },
  {
    id: 6,
    name: "Healthcare Specialist",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_1ff5eae17-1768319357841.png",
    previewAlt: "Healthcare professional resume template with medical industry styling showing certifications and clinical experience in clean organized layout with teal accents",
    description: "Specialized design for healthcare professionals. Emphasizes certifications, clinical experience, and patient care competencies.",
    style: "classic",
    industries: ["Healthcare", "Medical", "Nursing"],
    atsScore: 91,
    rating: 5,
    downloads: 8567,
    isFeatured: false,
    isNew: true,
    features: [
    "Healthcare-specific sections",
    "Certification highlights",
    "Professional medical styling",
    "ATS-optimized for healthcare"]

  },
  {
    id: 7,
    name: "Academic Scholar",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_135d008c5-1768266476181.png",
    previewAlt: "Academic resume template with scholarly design featuring research publications and teaching experience sections in traditional academic format with serif typography",
    description: "Comprehensive template for academic positions. Includes sections for publications, research, and teaching experience with formal styling.",
    style: "classic",
    industries: ["Education", "Research", "Academia"],
    atsScore: 87,
    rating: 4,
    downloads: 6234,
    isFeatured: false,
    isNew: false,
    features: [
    "Academic-focused sections",
    "Publication listings",
    "Research emphasis",
    "Traditional academic format"]

  },
  {
    id: 8,
    name: "Startup Innovator",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_1e655b099-1766762600876.png",
    previewAlt: "Modern startup resume template with innovative design elements and sections for entrepreneurial experience and startup projects in vibrant color palette",
    description: "Dynamic design for startup environments and entrepreneurial roles. Highlights innovation, adaptability, and diverse skill sets.",
    style: "modern",
    industries: ["Startups", "Technology", "Innovation"],
    atsScore: 84,
    rating: 4,
    downloads: 9876,
    isFeatured: false,
    isNew: true,
    features: [
    "Startup-friendly design",
    "Innovation emphasis",
    "Flexible section layout",
    "Modern visual appeal"]

  },
  {
    id: 9,
    name: "Marketing Maven",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab0e8700-1767539137455.png",
    previewAlt: "Marketing professional resume template with creative sections for campaign achievements and brand strategy experience in bold modern design with orange accents",
    description: "Engaging design for marketing professionals. Showcases campaigns, metrics, and creative achievements with visual impact.",
    style: "creative",
    industries: ["Marketing", "Advertising", "Brand Management"],
    atsScore: 82,
    rating: 4,
    downloads: 10234,
    isFeatured: false,
    isNew: false,
    features: [
    "Campaign highlights",
    "Metrics-focused sections",
    "Creative visual elements",
    "Brand-friendly design"]

  },
  {
    id: 10,
    name: "Finance Expert",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_1d716a758-1769272982482.png",
    previewAlt: "Finance professional resume template with corporate styling featuring financial analysis experience and certifications in traditional business format with green accents",
    description: "Professional template for finance and accounting roles. Emphasizes analytical skills, certifications, and quantitative achievements.",
    style: "executive",
    industries: ["Finance", "Accounting", "Banking"],
    atsScore: 93,
    rating: 5,
    downloads: 8945,
    isFeatured: false,
    isNew: false,
    features: [
    "Finance-specific sections",
    "Certification emphasis",
    "Professional corporate styling",
    "Strong ATS optimization"]

  },
  {
    id: 11,
    name: "Engineering Pro",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_13884ff4f-1764680153752.png",
    previewAlt: "Engineering resume template with technical design showing project experience and engineering skills in structured professional layout with blue technical styling",
    description: "Technical template for engineering professionals. Highlights projects, technical skills, and problem-solving capabilities.",
    style: "modern",
    industries: ["Engineering", "Manufacturing", "Construction"],
    atsScore: 90,
    rating: 5,
    downloads: 7654,
    isFeatured: false,
    isNew: false,
    features: [
    "Technical project emphasis",
    "Engineering-specific sections",
    "Clear technical skills display",
    "Professional engineering format"]

  },
  {
    id: 12,
    name: "Sales Champion",
    preview: "https://img.rocket.new/generatedImages/rocket_gen_img_16f75073a-1767866538422.png",
    previewAlt: "Sales professional resume template with achievement-focused design highlighting sales metrics and client relationships in dynamic business layout with red accents",
    description: "Results-driven template for sales professionals. Emphasizes achievements, metrics, and client relationship management.",
    style: "modern",
    industries: ["Sales", "Business Development", "Account Management"],
    atsScore: 88,
    rating: 4,
    downloads: 11567,
    isFeatured: false,
    isNew: true,
    features: [
    "Achievement-focused layout",
    "Metrics and KPI sections",
    "Client success highlights",
    "Dynamic professional design"]

  }];


  const filteredTemplates = useMemo(() => {
    return templates?.filter((template) => {
      const categoryMatch = selectedCategory === 'all' ||
      template?.industries?.some((ind) => ind?.toLowerCase()?.includes(selectedCategory?.toLowerCase()));

      const styleMatch = selectedStyle === 'all' || template?.style === selectedStyle;

      let atsMatch = true;
      if (selectedATSLevel === 'excellent') {
        atsMatch = template?.atsScore >= 90;
      } else if (selectedATSLevel === 'good') {
        atsMatch = template?.atsScore >= 75 && template?.atsScore < 90;
      } else if (selectedATSLevel === 'fair') {
        atsMatch = template?.atsScore >= 60 && template?.atsScore < 75;
      }

      return categoryMatch && styleMatch && atsMatch;
    });
  }, [selectedCategory, selectedStyle, selectedATSLevel, templates]);

  const featuredTemplates = templates?.filter((t) => t?.isFeatured);

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedStyle('all');
    setSelectedATSLevel('all');
  };

  const handlePreview = (template) => {
    setPreviewTemplate(template);
  };

  const handleClosePreview = () => {
    setPreviewTemplate(null);
  };

  const handleSelectTemplate = (template) => {
    navigate('/resume-creation-wizard', { state: { selectedTemplate: template } });
  };

  const handleLogout = () => {
    navigate('/user-login');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={mockUser} onLogout={handleLogout} />
      <main className="pt-20 pb-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 md:mb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-2">
                  Resume Templates
                </h1>
                <p className="text-base md:text-lg text-muted-foreground font-caption">
                  Choose from our collection of ATS-optimized professional templates
                </p>
              </div>
              <Button
                variant="outline"
                size="default"
                onClick={() => navigate('/user-dashboard')}
                iconName="ArrowLeft"
                iconPosition="left">

                Back to Dashboard
              </Button>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 md:p-5 flex items-start gap-3">
              <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm md:text-base text-foreground font-caption">
                  <strong>Pro Tip:</strong> All templates are optimized for Applicant Tracking Systems (ATS) to ensure your resume gets noticed by recruiters. Higher ATS scores indicate better compatibility with automated screening systems.
                </p>
              </div>
            </div>
          </div>

          <FeaturedSection
            templates={featuredTemplates}
            onPreview={handlePreview}
            onSelect={handleSelectTemplate} />


          <FilterSection
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedStyle={selectedStyle}
            onStyleChange={setSelectedStyle}
            selectedATSLevel={selectedATSLevel}
            onATSLevelChange={setSelectedATSLevel}
            resultCount={filteredTemplates?.length}
            onClearFilters={handleClearFilters} />


          {filteredTemplates?.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredTemplates?.map((template) =>
            <TemplateCard
              key={template?.id}
              template={template}
              onPreview={handlePreview}
              onSelect={handleSelectTemplate} />

            )}
            </div> :

          <div className="text-center py-16 md:py-24">
              <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Icon name="Search" size={32} color="var(--color-muted-foreground)" />
              </div>
              <h3 className="font-heading font-semibold text-xl md:text-2xl text-foreground mb-2">
                No Templates Found
              </h3>
              <p className="text-sm md:text-base text-muted-foreground mb-6 font-caption">
                Try adjusting your filters to see more results
              </p>
              <Button
              variant="outline"
              size="default"
              onClick={handleClearFilters}
              iconName="RotateCcw"
              iconPosition="left">

                Reset Filters
              </Button>
            </div>
          }
        </div>
      </main>
      {previewTemplate &&
      <TemplatePreviewModal
        template={previewTemplate}
        onClose={handleClosePreview}
        onSelect={handleSelectTemplate} />

      }
    </div>);

};

export default TemplateGallery;