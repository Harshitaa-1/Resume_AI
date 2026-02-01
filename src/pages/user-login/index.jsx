import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import LoginForm from './components/LoginForm';
import SocialLoginButton from './components/SocialLoginButton';
import TrustIndicators from './components/TrustIndicators';
import Divider from './components/Divider';
import Icon from '../../components/AppIcon';


const UserLogin = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const mockCredentials = {
    email: "demo@airesume.com",
    password: "Demo@123"
  };

  const handleLogin = async (formData) => {
    setIsLoading(true);
    setLoginError('');

    setTimeout(() => {
      if (
        formData?.email === mockCredentials?.email &&
        formData?.password === mockCredentials?.password
      ) {
        navigate('/user-dashboard');
      } else {
        setLoginError(`Invalid credentials. Please use:\nEmail: ${mockCredentials?.email}\nPassword: ${mockCredentials?.password}`);
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleSocialLogin = (provider) => {
    setLoginError('');
    setIsLoading(true);
    setTimeout(() => {
      navigate('/user-dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 md:pt-24 lg:pt-28 pb-8 md:pb-12 lg:pb-16 px-4 md:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="bg-card rounded-xl md:rounded-2xl lg:rounded-3xl shadow-warm-lg p-6 md:p-8 lg:p-10">
            <div className="text-center mb-6 md:mb-8 lg:mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-primary to-accent mb-4 md:mb-5 lg:mb-6">
                <Icon name="FileText" size={32} color="#FFFFFF" />
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2 md:mb-3">
                Welcome Back
              </h1>
              <p className="text-sm md:text-base lg:text-lg font-body text-muted-foreground">
                Sign in to continue building your professional resume
              </p>
            </div>

            {loginError && (
              <div className="mb-4 md:mb-5 lg:mb-6 p-4 bg-error/10 border border-error/20 rounded-lg flex items-start gap-3">
                <Icon name="AlertCircle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
                <p className="text-sm md:text-base font-caption text-error whitespace-pre-line">
                  {loginError}
                </p>
              </div>
            )}

            <div className="space-y-3 md:space-y-4 mb-4 md:mb-5 lg:mb-6">
              <SocialLoginButton
                provider="Google"
                icon="Chrome"
                onClick={() => handleSocialLogin('Google')}
                disabled={isLoading}
              />
              <SocialLoginButton
                provider="LinkedIn"
                icon="Linkedin"
                onClick={() => handleSocialLogin('LinkedIn')}
                disabled={isLoading}
              />
            </div>

            <Divider text="OR CONTINUE WITH EMAIL" />

            <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

            <div className="mt-6 md:mt-7 lg:mt-8 text-center">
              <p className="text-sm md:text-base font-caption text-muted-foreground">
                Don't have an account?{' '}
                <Link
                  to="/user-registration"
                  className="font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Create new account
                </Link>
              </p>
            </div>

            <TrustIndicators />

            <div className="mt-6 md:mt-7 lg:mt-8 pt-6 md:pt-7 lg:pt-8 border-t border-border">
              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="text-sm md:text-base font-caption font-semibold text-foreground mb-1">
                    Your Data is Protected
                  </h3>
                  <p className="text-xs md:text-sm font-body text-muted-foreground">
                    We use industry-standard encryption to protect your personal information and resume data. Your privacy is our priority.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 md:mt-8 lg:mt-10 text-center">
            <p className="text-xs md:text-sm font-caption text-muted-foreground mb-4">
              Trusted by over 50,000 professionals worldwide
            </p>
            <div className="flex items-center justify-center gap-4 md:gap-6 lg:gap-8 flex-wrap">
              <div className="flex items-center gap-2">
                <Icon name="Star" size={16} color="var(--color-warning)" />
                <span className="text-xs md:text-sm font-caption text-foreground font-medium">
                  4.9/5 Rating
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Users" size={16} color="var(--color-primary)" />
                <span className="text-xs md:text-sm font-caption text-foreground font-medium">
                  50K+ Users
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Award" size={16} color="var(--color-accent)" />
                <span className="text-xs md:text-sm font-caption text-foreground font-medium">
                  Award Winning
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserLogin;