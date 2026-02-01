import React from 'react';
import Icon from '../../../components/AppIcon';

const SocialLoginButton = ({ provider, icon, onClick, disabled = false }) => {
  const getProviderStyles = () => {
    switch (provider?.toLowerCase()) {
      case 'google':
        return 'bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200';
      case 'linkedin':
        return 'bg-[#0A66C2] hover:bg-[#004182] text-white border-2 border-[#0A66C2]';
      default:
        return 'bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200';
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center justify-center gap-3 px-4 py-3 md:py-3.5 lg:py-4 rounded-lg font-caption font-medium text-sm md:text-base transition-all duration-250 ${getProviderStyles()} ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      }`}
      aria-label={`Sign in with ${provider}`}
    >
      <Icon name={icon} size={20} className="flex-shrink-0" />
      <span>Continue with {provider}</span>
    </button>
  );
};

export default SocialLoginButton;