import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ user = null, onLogout = () => {} }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authDropdownOpen, setAuthDropdownOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' },
    { label: 'Create Resume', path: '/resume-creation-wizard', icon: 'FilePlus' },
    { label: 'Templates', path: '/template-gallery', icon: 'Layers' }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleAuthDropdownToggle = () => {
    setAuthDropdownOpen(!authDropdownOpen);
  };

  const handleLogout = () => {
    setAuthDropdownOpen(false);
    onLogout();
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    const parts = name?.split(' ');
    if (parts?.length >= 2) {
      return `${parts?.[0]?.[0]}${parts?.[1]?.[0]}`?.toUpperCase();
    }
    return name?.substring(0, 2)?.toUpperCase();
  };

  return (
    <>
      <header className="header-container">
        <div className="header-content">
          <Link to="/user-dashboard" className="header-logo">
            <div className="header-logo-icon">
              <Icon name="FileText" size={24} color="#FFFFFF" />
            </div>
            <span className="header-logo-text">AI Resume Generator</span>
          </Link>

          <nav className="header-nav">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`header-nav-link ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                {item?.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            {user ? (
              <div className="auth-indicator relative">
                <button
                  onClick={handleAuthDropdownToggle}
                  className="flex items-center gap-3 cursor-pointer"
                  aria-label="User menu"
                >
                  <div className="auth-user-avatar">
                    {getUserInitials(user?.name)}
                  </div>
                  <span className="auth-user-name">{user?.name}</span>
                  <Icon 
                    name={authDropdownOpen ? "ChevronUp" : "ChevronDown"} 
                    size={16} 
                    color="var(--color-muted-foreground)" 
                  />
                </button>

                {authDropdownOpen && (
                  <div className="auth-dropdown">
                    <button
                      onClick={() => {
                        setAuthDropdownOpen(false);
                      }}
                      className="auth-dropdown-item"
                    >
                      <Icon name="User" size={16} className="inline mr-2" />
                      Profile
                    </button>
                    <button
                      onClick={() => {
                        setAuthDropdownOpen(false);
                      }}
                      className="auth-dropdown-item"
                    >
                      <Icon name="Settings" size={16} className="inline mr-2" />
                      Settings
                    </button>
                    <button
                      onClick={handleLogout}
                      className="auth-dropdown-item"
                    >
                      <Icon name="LogOut" size={16} className="inline mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/user-login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/user-registration">
                  <Button variant="default" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>
      <button
        onClick={handleMobileMenuToggle}
        className="header-mobile-toggle"
        aria-label="Toggle mobile menu"
      >
        <Icon 
          name={mobileMenuOpen ? "X" : "Menu"} 
          size={24} 
          color="var(--color-foreground)" 
        />
      </button>
      <div className={`mobile-nav-overlay ${!mobileMenuOpen ? 'closed' : ''}`}>
        <div className="mobile-nav-content">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              onClick={closeMobileMenu}
              className={`mobile-nav-link ${isActivePath(item?.path) ? 'active' : ''}`}
            >
              <Icon name={item?.icon} size={20} className="inline mr-3" />
              {item?.label}
            </Link>
          ))}

          <div className="mt-8 pt-6 border-t border-border">
            {user ? (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="auth-user-avatar">
                    {getUserInitials(user?.name)}
                  </div>
                  <span className="font-caption font-medium text-foreground">
                    {user?.name}
                  </span>
                </div>
                <Link
                  to="#"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  <Icon name="User" size={20} className="inline mr-3" />
                  Profile
                </Link>
                <Link
                  to="#"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  <Icon name="Settings" size={20} className="inline mr-3" />
                  Settings
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    closeMobileMenu();
                  }}
                  className="mobile-nav-link w-full text-left"
                >
                  <Icon name="LogOut" size={20} className="inline mr-3" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/user-login"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  <Icon name="LogIn" size={20} className="inline mr-3" />
                  Login
                </Link>
                <Link
                  to="/user-registration"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  <Icon name="UserPlus" size={20} className="inline mr-3" />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;