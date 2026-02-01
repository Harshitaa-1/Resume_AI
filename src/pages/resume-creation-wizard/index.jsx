import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ContextualActionBar from '../../components/ui/ContextualActionBar';
import StepIndicator from './components/StepIndicator';
import TemplateSelector from './components/TemplateSelector';
import PersonalInfoForm from './components/PersonalInfoForm';
import WorkExperienceForm from './components/WorkExperienceForm';
import EducationForm from './components/EducationForm';
import SkillsForm from './components/SkillsForm';
import ProjectsForm from './components/ProjectsForm';
import AIGenerationPanel from './components/AIGenerationPanel';
import ResumePreview from './components/ResumePreview';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const ResumeCreationWizard = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [saveStatus, setSaveStatus] = useState('saved');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      title: '',
      city: '',
      state: '',
      linkedin: '',
      portfolio: ''
    },
    experience: [
      {
        id: Date.now(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
        achievements: ['']
      }
    ],
    education: [
      {
        id: Date.now(),
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        current: false,
        gpa: '',
        achievements: ''
      }
    ],
    skills: {
      technical: [],
      soft: [],
      languages: [],
      tools: []
    },
    projects: [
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
    ]
  });

  const steps = [
    { id: 'template', label: 'Template', icon: 'Layout' },
    { id: 'personal', label: 'Personal Info', icon: 'User' },
    { id: 'experience', label: 'Experience', icon: 'Briefcase' },
    { id: 'education', label: 'Education', icon: 'GraduationCap' },
    { id: 'skills', label: 'Skills', icon: 'Lightbulb' },
    { id: 'projects', label: 'Projects', icon: 'FolderGit2' }
  ];

  const mockUser = {
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com"
  };

  const validateStep = () => {
    const newErrors = {};
    
    if (currentStep === 1) {
      if (!formData?.personalInfo?.firstName) newErrors.firstName = 'First name is required';
      if (!formData?.personalInfo?.lastName) newErrors.lastName = 'Last name is required';
      if (!formData?.personalInfo?.email) newErrors.email = 'Email is required';
      if (!formData?.personalInfo?.phone) newErrors.phone = 'Phone number is required';
      if (!formData?.personalInfo?.title) newErrors.title = 'Professional title is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < steps?.length - 1) {
        setCurrentStep(currentStep + 1);
        setSaveStatus('saving');
        setTimeout(() => setSaveStatus('saved'), 1000);
      } else {
        handleSave();
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepIndex) => {
    if (stepIndex <= currentStep || validateStep()) {
      setCurrentStep(stepIndex);
    }
  };

  const handleSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('saved');
      navigate('/resume-editor', { state: { resumeData: formData, template: selectedTemplate } });
    }, 1500);
  };

  const handleAIGenerate = (type, prompt) => {
    setIsGenerating(true);
    
    setTimeout(() => {
      let generatedContent = '';
      
      switch(type) {
        case 'experience':
          generatedContent = `Led cross-functional team of 5 developers in designing and implementing scalable microservices architecture, resulting in 40% improvement in system performance.\n\nSpearheaded migration from monolithic to microservices architecture, reducing deployment time by 60% and improving system reliability.\n\nMentored junior developers through code reviews and pair programming sessions, contributing to team skill development and code quality improvement.`;
          break;
        case 'summary':
          generatedContent = `Results-driven software engineer with 10+ years of experience in full-stack development, specializing in React and Node.js ecosystems. Proven track record of delivering high-quality, scalable applications while leading development teams and implementing best practices. Passionate about clean code architecture and continuous learning.`;
          break;
        case 'achievements':
          generatedContent = `• Reduced application deployment time by 60% through implementation of automated CI/CD pipeline\n• Mentored 3 junior developers, resulting in their promotion to mid-level positions within 18 months\n• Architected and delivered microservices platform serving 1M+ daily active users with 99.9% uptime`;
          break;
        case 'skills':
          generatedContent = `Expert-level proficiency in JavaScript ecosystem including React, Node.js, and TypeScript. Extensive experience with cloud platforms (AWS, Azure) and containerization technologies (Docker, Kubernetes). Strong background in agile methodologies, test-driven development, and DevOps practices.`;
          break;
        default:
          generatedContent = prompt;
      }
      
      setIsGenerating(false);
      alert(`AI Generated Content:\n\n${generatedContent}\n\nThis content has been generated and can be copied to your resume sections.`);
    }, 2000);
  };

  const handleExport = () => {
    alert('Export functionality will generate a PDF version of your resume. This feature will be available in the resume editor.');
  };

  const handlePreview = () => {
    setShowPreview(!showPreview);
  };

  const handleBack = () => {
    navigate('/user-dashboard');
  };

  const handleLogout = () => {
    navigate('/user-login');
  };

  const renderStepContent = () => {
    switch(currentStep) {
      case 0:
        return (
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateSelect={setSelectedTemplate}
          />
        );
      case 1:
        return (
          <PersonalInfoForm
            formData={formData?.personalInfo}
            onChange={(data) => setFormData({ ...formData, personalInfo: data })}
            errors={errors}
          />
        );
      case 2:
        return (
          <WorkExperienceForm
            experiences={formData?.experience}
            onChange={(data) => setFormData({ ...formData, experience: data })}
            errors={errors}
          />
        );
      case 3:
        return (
          <EducationForm
            education={formData?.education}
            onChange={(data) => setFormData({ ...formData, education: data })}
            errors={errors}
          />
        );
      case 4:
        return (
          <SkillsForm
            skills={formData?.skills}
            onChange={(data) => setFormData({ ...formData, skills: data })}
            errors={errors}
          />
        );
      case 5:
        return (
          <ProjectsForm
            projects={formData?.projects}
            onChange={(data) => setFormData({ ...formData, projects: data })}
            errors={errors}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={mockUser} onLogout={handleLogout} />
      <ContextualActionBar
        context="wizard"
        onSave={handleSave}
        onExport={handleExport}
        onAIGenerate={() => {}}
        onPreview={handlePreview}
        onBack={handleBack}
        saveStatus={saveStatus}
        showAIActions={false}
        showExportActions={false}
      />
      <main className="pt-32 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 md:mb-8">
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">
              Create Your Resume
            </h1>
            <p className="font-body text-base md:text-lg text-muted-foreground">
              Follow the steps below to build your professional resume with AI assistance
            </p>
          </div>

          <StepIndicator
            steps={steps}
            currentStep={currentStep}
            onStepClick={handleStepClick}
          />

          <div className="mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <div className="bg-card rounded-lg shadow-warm-md p-4 md:p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name={steps?.[currentStep]?.icon} size={24} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl md:text-2xl font-semibold text-foreground">
                      {steps?.[currentStep]?.label}
                    </h2>
                    <p className="font-caption text-sm text-muted-foreground">
                      Step {currentStep + 1} of {steps?.length}
                    </p>
                  </div>
                </div>

                {renderStepContent()}

                <div className="flex flex-col md:flex-row gap-3 mt-6 md:mt-8 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    iconName="ChevronLeft"
                    iconPosition="left"
                    className="md:w-auto"
                  >
                    Previous
                  </Button>
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleNext}
                    iconName={currentStep === steps?.length - 1 ? "Check" : "ChevronRight"}
                    iconPosition="right"
                    className="flex-1 md:flex-initial md:ml-auto"
                  >
                    {currentStep === steps?.length - 1 ? 'Complete & Edit' : 'Next Step'}
                  </Button>
                </div>
              </div>

              {currentStep > 0 && (
                <AIGenerationPanel
                  onGenerate={handleAIGenerate}
                  isGenerating={isGenerating}
                />
              )}
            </div>

            <div className={`lg:sticky lg:top-32 lg:self-start ${showPreview ? 'block' : 'hidden lg:block'}`}>
              <ResumePreview
                formData={formData}
                selectedTemplate={selectedTemplate}
              />
            </div>
          </div>

          <button
            onClick={handlePreview}
            className="lg:hidden fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-warm-xl flex items-center justify-center z-50 transition-smooth hover:scale-105"
            aria-label="Toggle preview"
          >
            <Icon name={showPreview ? "X" : "Eye"} size={24} color="currentColor" />
          </button>
        </div>
      </main>
    </div>
  );
};

export default ResumeCreationWizard;