import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import UserLogin from './pages/user-login';
import ResumeEditor from './pages/resume-editor';
import ResumeCreationWizard from './pages/resume-creation-wizard';
import TemplateGallery from './pages/template-gallery';
import UserDashboard from './pages/user-dashboard';
import UserRegistration from './pages/user-registration';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<UserLogin />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/resume-editor" element={<ResumeEditor />} />
        <Route path="/resume-creation-wizard" element={<ResumeCreationWizard />} />
        <Route path="/template-gallery" element={<TemplateGallery />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/user-registration" element={<UserRegistration />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
