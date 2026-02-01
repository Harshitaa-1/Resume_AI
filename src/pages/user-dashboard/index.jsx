import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import ResumeCard from './components/ResumeCard';
import StatsCard from './components/StatsCard';
import QuickActionCard from './components/QuickActionCard';
import FilterBar from './components/FilterBar';
import EmptyState from './components/EmptyState';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import BulkActionsBar from './components/BulkActionsBar';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [user] = useState({
    name: "Sarah Mitchell",
    email: "sarah.mitchell@email.com"
  });

  const [resumes, setResumes] = useState([
  {
    id: 1,
    title: "Senior Software Engineer Resume",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1e9b92225-1769173122087.png",
    thumbnailAlt: "Professional modern resume template with clean layout showing software engineer position with blue accent colors and structured sections",
    template: "Modern Professional",
    lastModified: "2 hours ago",
    optimizationScore: 92,
    isAtsOptimized: true,
    createdDate: new Date(2026, 0, 24)
  },
  {
    id: 2,
    title: "Product Manager Application",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_11663bddc-1769272978634.png",
    thumbnailAlt: "Classic elegant resume template with serif fonts displaying product manager role with organized work experience and education sections",
    template: "Classic Elegant",
    lastModified: "1 day ago",
    optimizationScore: 87,
    isAtsOptimized: true,
    createdDate: new Date(2026, 0, 23)
  },
  {
    id: 3,
    title: "UX Designer Portfolio Resume",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab0e8700-1767539137455.png",
    thumbnailAlt: "Creative bold resume template with vibrant orange accents showcasing UX designer portfolio with visual project highlights and skills matrix",
    template: "Creative Bold",
    lastModified: "3 days ago",
    optimizationScore: 78,
    isAtsOptimized: false,
    createdDate: new Date(2026, 0, 21)
  },
  {
    id: 4,
    title: "Data Analyst Position",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1c86ba6b2-1765878100427.png",
    thumbnailAlt: "Minimal clean resume template with simple black and white design for data analyst role featuring technical skills and certifications",
    template: "Minimal Clean",
    lastModified: "5 days ago",
    optimizationScore: 95,
    isAtsOptimized: true,
    createdDate: new Date(2026, 0, 19)
  },
  {
    id: 5,
    title: "Marketing Director Resume",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_195564853-1769272978216.png",
    thumbnailAlt: "Executive premium resume template with sophisticated navy blue header showing marketing director position with leadership achievements",
    template: "Executive Premium",
    lastModified: "1 week ago",
    optimizationScore: 89,
    isAtsOptimized: true,
    createdDate: new Date(2026, 0, 17)
  },
  {
    id: 6,
    title: "Frontend Developer CV",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_138817c9c-1764782793767.png",
    thumbnailAlt: "Modern professional resume template with teal color scheme for frontend developer showcasing technical stack and GitHub projects",
    template: "Modern Professional",
    lastModified: "2 weeks ago",
    optimizationScore: 84,
    isAtsOptimized: true,
    createdDate: new Date(2026, 0, 10)
  }]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [filterTemplate, setFilterTemplate] = useState('all');
  const [selectedResumes, setSelectedResumes] = useState([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState(null);

  const stats = {
    totalResumes: resumes?.length,
    totalDownloads: 47,
    aiGenerations: 23,
    avgScore: Math.round(resumes?.reduce((acc, r) => acc + r?.optimizationScore, 0) / resumes?.length)
  };

  const quickActions = [
  {
    icon: "Sparkles",
    title: "AI Resume Builder",
    description: "Let AI create your resume from scratch with intelligent suggestions",
    route: "/resume-creation-wizard",
    iconColor: "var(--color-primary)"
  },
  {
    icon: "Layers",
    title: "Browse Templates",
    description: "Explore our collection of professional resume templates",
    route: "/template-gallery",
    iconColor: "var(--color-accent)"
  },
  {
    icon: "FileText",
    title: "Import Existing Resume",
    description: "Upload your current resume and enhance it with AI",
    route: "/resume-creation-wizard",
    iconColor: "var(--color-success)"
  }];


  const getFilteredResumes = () => {
    let filtered = [...resumes];

    if (searchQuery) {
      filtered = filtered?.filter((resume) =>
      resume?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    if (filterTemplate !== 'all') {
      filtered = filtered?.filter((resume) =>
      resume?.template?.toLowerCase()?.includes(filterTemplate?.toLowerCase())
      );
    }

    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return b?.createdDate - a?.createdDate;
        case 'oldest':
          return a?.createdDate - b?.createdDate;
        case 'name':
          return a?.title?.localeCompare(b?.title);
        case 'score':
          return b?.optimizationScore - a?.optimizationScore;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredResumes = getFilteredResumes();

  const handleClearFilters = () => {
    setSearchQuery('');
    setSortBy('recent');
    setFilterTemplate('all');
  };

  const handleDeleteClick = (resumeId) => {
    const resume = resumes?.find((r) => r?.id === resumeId);
    setResumeToDelete(resume);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (resumeToDelete) {
      setResumes(resumes?.filter((r) => r?.id !== resumeToDelete?.id));
      setSelectedResumes(selectedResumes?.filter((id) => id !== resumeToDelete?.id));
    }
    setDeleteModalOpen(false);
    setResumeToDelete(null);
  };

  const handleDuplicate = (resumeId) => {
    const resume = resumes?.find((r) => r?.id === resumeId);
    if (resume) {
      const newResume = {
        ...resume,
        id: Math.max(...resumes?.map((r) => r?.id)) + 1,
        title: `${resume?.title} (Copy)`,
        lastModified: "Just now",
        createdDate: new Date()
      };
      setResumes([newResume, ...resumes]);
    }
  };

  const handleDownload = (resumeId) => {
    console.log(`Downloading resume ${resumeId}`);
  };

  const handleSelectAll = () => {
    setSelectedResumes(filteredResumes?.map((r) => r?.id));
  };

  const handleDeselectAll = () => {
    setSelectedResumes([]);
  };

  const handleBulkDelete = () => {
    setResumes(resumes?.filter((r) => !selectedResumes?.includes(r?.id)));
    setSelectedResumes([]);
  };

  const handleBulkDownload = () => {
    console.log(`Downloading ${selectedResumes?.length} resumes`);
  };

  const handleLogout = () => {
    navigate('/user-login');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={handleLogout} />
      <main className="pt-20 px-4 md:px-6 lg:px-8 pb-8 md:pb-12 lg:pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 md:mb-8 lg:mb-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
              <div>
                <h1 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-2">
                  My Resumes
                </h1>
                <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-caption">
                  Manage your professional resume portfolio
                </p>
              </div>

              <Button
                variant="default"
                size="lg"
                onClick={() => navigate('/resume-creation-wizard')}
                iconName="Plus"
                iconPosition="left">

                Create New Resume
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
              <StatsCard
                icon="FileText"
                label="Total Resumes"
                value={stats?.totalResumes}
                trend="up"
                trendValue="+2" />

              <StatsCard
                icon="Download"
                label="Total Downloads"
                value={stats?.totalDownloads}
                trend="up"
                trendValue="+12" />

              <StatsCard
                icon="Sparkles"
                label="AI Generations"
                value={stats?.aiGenerations}
                trend="up"
                trendValue="+5" />

              <StatsCard
                icon="TrendingUp"
                label="Avg. Score"
                value={`${stats?.avgScore}%`}
                trend="up"
                trendValue="+3%" />

            </div>
          </div>

          <div className="mb-6 md:mb-8 lg:mb-10">
            <h2 className="font-heading font-semibold text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-5 lg:mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
              {quickActions?.map((action, index) =>
              <QuickActionCard key={index} {...action} />
              )}
            </div>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-5 lg:mb-6">
              Your Resumes
            </h2>

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              filterTemplate={filterTemplate}
              onFilterTemplateChange={setFilterTemplate}
              onClearFilters={handleClearFilters} />


            <BulkActionsBar
              selectedCount={selectedResumes?.length}
              totalCount={filteredResumes?.length}
              onSelectAll={handleSelectAll}
              onDeselectAll={handleDeselectAll}
              onBulkDelete={handleBulkDelete}
              onBulkDownload={handleBulkDownload}
              allSelected={selectedResumes?.length === filteredResumes?.length && filteredResumes?.length > 0} />


            {filteredResumes?.length === 0 ?
            <EmptyState
              hasFilters={searchQuery || sortBy !== 'recent' || filterTemplate !== 'all'}
              onClearFilters={handleClearFilters} /> :


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
                {filteredResumes?.map((resume) =>
              <ResumeCard
                key={resume?.id}
                resume={resume}
                onDelete={handleDeleteClick}
                onDuplicate={handleDuplicate}
                onDownload={handleDownload} />

              )}
              </div>
            }
          </div>
        </div>
      </main>
      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        resumeTitle={resumeToDelete?.title}
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setDeleteModalOpen(false);
          setResumeToDelete(null);
        }} />

    </div>);

};

export default UserDashboard;