import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';
import TrustSignals from './components/TrustSignals';
import RegistrationProgress from './components/RegistrationProgress';

const UserRegistration = () => {
  const [registrationStep] = useState(1);

  const features = [
  {
    icon: 'Sparkles',
    title: 'AI-Powered Generation',
    description: 'Create professional resumes in minutes with advanced AI technology'
  },
  {
    icon: 'Layout',
    title: 'Multiple Templates',
    description: 'Choose from dozens of ATS-optimized professional templates'
  },
  {
    icon: 'Download',
    title: 'Export Anywhere',
    description: 'Download your resume in PDF, DOCX, and other popular formats'
  },
  {
    icon: 'BarChart3',
    title: 'Performance Analytics',
    description: 'Track how your resume performs with detailed insights'
  }];


  return (
    <>
      <Helmet>
        <title>Create Account - AI Resume Generator</title>
        <meta
          name="description"
          content="Sign up for AI Resume Generator to create professional, ATS-optimized resumes with AI-powered content generation and customizable templates." />

      </Helmet>
      <Header user={null} />
      <div className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
            <div className="order-2 lg:order-1 space-y-6 md:space-y-8 lg:space-y-10">
              <div className="space-y-3 md:space-y-4">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full">
                  <Icon name="Sparkles" size={16} />
                  <span className="text-xs md:text-sm font-caption font-medium">
                    Join 50,000+ professionals
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
                  Create Your Professional Resume in Minutes
                </h1>

                <p className="text-base md:text-lg text-muted-foreground font-body">
                  Join thousands of job seekers who have successfully landed their dream jobs using our AI-powered resume builder. Start creating your standout resume today.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {features?.map((feature, index) =>
                <div
                  key={index}
                  className="bg-card rounded-lg p-4 md:p-5 lg:p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-md">

                    <div className="flex items-start gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon name={feature?.icon} size={20} color="var(--color-primary)" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm md:text-base font-caption font-semibold text-foreground">
                          {feature?.title}
                        </h3>
                        <p className="text-xs md:text-sm text-muted-foreground font-caption">
                          {feature?.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden lg:block">
                <div className="relative rounded-xl overflow-hidden shadow-xl">
                  <Image
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_19204142d-1764671823198.png"
                    alt="Professional woman in business attire working on laptop at modern office desk with resume documents and coffee cup, natural lighting from window"
                    className="w-full h-64 md:h-80 lg:h-96 object-cover" />

                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex -space-x-2">
                        {[1, 2, 3, 4]?.map((i) =>
                        <div
                          key={i}
                          className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary border-2 border-background flex items-center justify-center text-xs font-caption font-semibold text-primary-foreground">

                            {String.fromCharCode(64 + i)}
                          </div>
                        )}
                      </div>
                      <span className="text-sm md:text-base font-caption font-medium text-foreground">
                        50,000+ users
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground font-caption">
                      "This platform helped me land my dream job in just 2 weeks!"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="bg-card rounded-xl shadow-lg border border-border p-6 md:p-8 lg:p-10 space-y-6 md:space-y-8">
                <div className="space-y-2 md:space-y-3">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                    Create Your Account
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground font-caption">
                    Get started with your free account today
                  </p>
                </div>

                <RegistrationProgress currentStep={registrationStep} totalSteps={3} />

                <SocialRegistration />

                <RegistrationForm />

                <div className="text-center pt-4">
                  <p className="text-sm md:text-base text-muted-foreground font-caption">
                    Already have an account?{' '}
                    <Link
                      to="/user-login"
                      className="text-primary hover:underline font-medium transition-colors">

                      Sign in here
                    </Link>
                  </p>
                </div>

                <TrustSignals />
              </div>
            </div>
          </div>
        </div>

        <footer className="bg-card border-t border-border mt-12 md:mt-16 lg:mt-20">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Icon name="FileText" size={18} color="#FFFFFF" />
                </div>
                <span className="font-heading font-semibold text-base md:text-lg text-foreground">
                  AI Resume Generator
                </span>
              </div>

              <p className="text-xs md:text-sm text-muted-foreground font-caption text-center md:text-left">
                © {new Date()?.getFullYear()} AI Resume Generator. All rights reserved.
              </p>

              <div className="flex items-center gap-4 md:gap-6">
                <a href="#" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors font-caption">
                  Privacy
                </a>
                <a href="#" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors font-caption">
                  Terms
                </a>
                <a href="#" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors font-caption">
                  Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>);

};

export default UserRegistration;