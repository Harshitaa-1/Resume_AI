import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ContextualActionBar from '../../components/ui/ContextualActionBar';
import PersonalInfoSection from './components/PersonalInfoSection';
import WorkExperienceSection from './components/WorkExperienceSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AIEnhancementPanel from './components/AIEnhancementPanel';
import ResumePreview from './components/ResumePreview';
import Button from '../../components/ui/Button';


const ResumeEditor = () => {
  const navigate = useNavigate();
  const [saveStatus, setSaveStatus] = useState('saved');
  const [showPreview, setShowPreview] = useState(false);
  const [currentTemplate, setCurrentTemplate] = useState('modern');
  const [draggedSection, setDraggedSection] = useState(null);

  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: "Sarah Johnson",
      title: "Senior Software Engineer",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 234-5678",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/sarahjohnson",
      summary: "Results-driven software engineer with 8+ years of experience building scalable web applications and leading cross-functional teams. Specialized in React, Node.js, and cloud architecture with a proven track record of delivering high-impact solutions."
    },
    workExperience: [
      {
        id: 1,
        company: "Tech Innovations Inc.",
        position: "Senior Software Engineer",
        location: "San Francisco, CA",
        startDate: "2021-03",
        endDate: "",
        current: true,
        description: "Lead development of enterprise-scale web applications serving 2M+ users",
        achievements: [
          "Architected and implemented microservices infrastructure reducing deployment time by 60%",
          "Mentored team of 5 junior developers and conducted code reviews",
          "Improved application performance by 45% through optimization strategies"
        ]
      },
      {
        id: 2,
        company: "Digital Solutions Corp",
        position: "Software Engineer",
        location: "San Jose, CA",
        startDate: "2018-06",
        endDate: "2021-02",
        current: false,
        description: "Developed and maintained customer-facing web applications",
        achievements: [
          "Built responsive React applications with 99.9% uptime",
          "Implemented CI/CD pipelines reducing release cycles by 40%",
          "Collaborated with UX team to improve user engagement by 35%"
        ]
      }
    ],
    education: [
      {
        id: 1,
        institution: "Stanford University",
        degree: "Bachelor of Science",
        field: "Computer Science",
        location: "Stanford, CA",
        startDate: "2014-09",
        endDate: "2018-05",
        current: false,
        gpa: "3.8/4.0",
        achievements: [
          "Dean\'s List all semesters",
          "President of Computer Science Club",
          "Relevant coursework: Data Structures, Algorithms, Web Development"
        ]
      }
    ],
    skills: [
      {
        id: 1,
        category: "technical",
        items: ["React.js", "Node.js", "TypeScript", "Python", "AWS", "Docker", "Kubernetes"]
      },
      {
        id: 2,
        category: "tools",
        items: ["Git", "Jenkins", "Jira", "Figma", "PostgreSQL", "MongoDB"]
      },
      {
        id: 3,
        category: "soft",
        items: ["Team Leadership", "Agile Methodologies", "Problem Solving", "Communication"]
      }
    ],
    projects: [
      {
        id: 1,
        name: "E-commerce Platform Redesign",
        role: "Lead Developer",
        duration: "Jan 2024 - Mar 2024",
        technologies: "React, Node.js, MongoDB, AWS",
        description: "Led complete redesign of e-commerce platform serving 500K+ monthly users",
        achievements: [
          "Increased conversion rate by 28% through improved UX",
          "Reduced page load time by 55% using performance optimization",
          "Implemented real-time inventory management system"
        ],
        link: "https://github.com/sarahjohnson/ecommerce-platform"
      },
      {
        id: 2,
        name: "AI-Powered Analytics Dashboard",
        role: "Full Stack Developer",
        duration: "Sep 2023 - Dec 2023",
        technologies: "React, Python, TensorFlow, PostgreSQL",
        description: "Built analytics dashboard with machine learning insights for business intelligence",
        achievements: [
          "Integrated ML models for predictive analytics",
          "Created interactive data visualizations using D3.js",
          "Processed and analyzed 10M+ data points daily"
        ],
        link: ""
      }
    ]
  });

  const [sectionOrder, setSectionOrder] = useState([
    'personalInfo',
    'workExperience',
    'education',
    'skills',
    'projects'
  ]);

  const mockUser = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com"
  };

  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      if (saveStatus === 'unsaved') {
        handleSave();
      }
    }, 30000);

    return () => clearInterval(autoSaveInterval);
  }, [saveStatus]);

  const handleDataChange = (section, data) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }));
    setSaveStatus('unsaved');
  };

  const handleSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('saved');
    }, 1000);
  };

  const handleExport = () => {
    alert('Resume exported successfully! In production, this would generate a PDF file.');
  };

  const handleAIGenerate = (section) => {
    alert(`AI content generation for ${section} would be triggered here. In production, this would call the AI API.`);
  };

  const handleBack = () => {
    if (saveStatus === 'unsaved') {
      const confirmLeave = window.confirm('You have unsaved changes. Are you sure you want to leave?');
      if (confirmLeave) {
        navigate('/user-dashboard');
      }
    } else {
      navigate('/user-dashboard');
    }
  };

  const handleLogout = () => {
    navigate('/user-login');
  };

  const handleDragStart = (section) => {
    setDraggedSection(section);
  };

  const handleDragEnd = () => {
    setDraggedSection(null);
  };

  const handleDrop = (targetSection) => {
    if (!draggedSection || draggedSection === targetSection) return;

    const newOrder = [...sectionOrder];
    const draggedIndex = newOrder?.indexOf(draggedSection);
    const targetIndex = newOrder?.indexOf(targetSection);

    newOrder?.splice(draggedIndex, 1);
    newOrder?.splice(targetIndex, 0, draggedSection);

    setSectionOrder(newOrder);
    setSaveStatus('unsaved');
  };

  const renderSection = (sectionKey) => {
    const commonProps = {
      onDragStart: () => handleDragStart(sectionKey),
      onDragEnd: handleDragEnd,
      isDragging: draggedSection === sectionKey
    };

    switch (sectionKey) {
      case 'personalInfo':
        return (
          <div
            key={sectionKey}
            onDrop={() => handleDrop(sectionKey)}
            onDragOver={(e) => e?.preventDefault()}
          >
            <PersonalInfoSection
              data={resumeData?.personalInfo}
              onChange={(data) => handleDataChange('personalInfo', data)}
              {...commonProps}
            />
          </div>
        );
      case 'workExperience':
        return (
          <div
            key={sectionKey}
            onDrop={() => handleDrop(sectionKey)}
            onDragOver={(e) => e?.preventDefault()}
          >
            <WorkExperienceSection
              experiences={resumeData?.workExperience}
              onChange={(data) => handleDataChange('workExperience', data)}
              {...commonProps}
            />
          </div>
        );
      case 'education':
        return (
          <div
            key={sectionKey}
            onDrop={() => handleDrop(sectionKey)}
            onDragOver={(e) => e?.preventDefault()}
          >
            <EducationSection
              education={resumeData?.education}
              onChange={(data) => handleDataChange('education', data)}
              {...commonProps}
            />
          </div>
        );
      case 'skills':
        return (
          <div
            key={sectionKey}
            onDrop={() => handleDrop(sectionKey)}
            onDragOver={(e) => e?.preventDefault()}
          >
            <SkillsSection
              skills={resumeData?.skills}
              onChange={(data) => handleDataChange('skills', data)}
              {...commonProps}
            />
          </div>
        );
      case 'projects':
        return (
          <div
            key={sectionKey}
            onDrop={() => handleDrop(sectionKey)}
            onDragOver={(e) => e?.preventDefault()}
          >
            <ProjectsSection
              projects={resumeData?.projects}
              onChange={(data) => handleDataChange('projects', data)}
              {...commonProps}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={mockUser} onLogout={handleLogout} />
      <ContextualActionBar
        context="editor"
        onSave={handleSave}
        onExport={handleExport}
        onAIGenerate={() => handleAIGenerate('all')}
        onPreview={() => setShowPreview(!showPreview)}
        onBack={handleBack}
        saveStatus={saveStatus}
        showAIActions={true}
        showExportActions={true}
      />
      <main className="pt-32 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-6">
            <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Resume Editor
            </h1>
            <p className="font-caption text-sm md:text-base text-muted-foreground">
              Edit your resume with real-time preview and AI-powered suggestions
            </p>
          </div>

          <div className="lg:hidden mb-4">
            <Button
              variant={showPreview ? "default" : "outline"}
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
              iconName={showPreview ? "Edit" : "Eye"}
              iconPosition="left"
              fullWidth
            >
              {showPreview ? "Edit Resume" : "Preview Resume"}
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className={`lg:col-span-5 space-y-6 ${showPreview ? 'hidden lg:block' : ''}`}>
              <div className="space-y-4">
                {sectionOrder?.map(renderSection)}
              </div>

              <div className="lg:hidden">
                <AIEnhancementPanel onGenerate={handleAIGenerate} />
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-2">
              <div className="sticky top-32">
                <AIEnhancementPanel onGenerate={handleAIGenerate} />
              </div>
            </div>

            <div className={`lg:col-span-5 ${!showPreview ? 'hidden lg:block' : ''}`}>
              <div className="sticky top-32">
                <ResumePreview
                  formData={resumeData}
                  selectedTemplate={currentTemplate}
                  onTemplateChange={setCurrentTemplate}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResumeEditor;