import React from 'react';

const Divider = ({ text = 'OR' }) => {
  return (
    <div className="relative flex items-center py-4 md:py-5 lg:py-6">
      <div className="flex-grow border-t border-border"></div>
      <span className="flex-shrink mx-4 text-sm md:text-base font-caption text-muted-foreground">
        {text}
      </span>
      <div className="flex-grow border-t border-border"></div>
    </div>
  );
};

export default Divider;