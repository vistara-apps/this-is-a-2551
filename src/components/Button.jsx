import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '', 
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-600 focus:ring-primary',
    secondary: 'bg-gray-100 text-textPrimary hover:bg-gray-200 focus:ring-gray-500',
    outline: 'border border-gray-300 bg-surface text-textPrimary hover:bg-gray-50 focus:ring-primary',
    icon: 'p-2 text-textSecondary hover:text-textPrimary hover:bg-gray-100 focus:ring-primary'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${variant !== 'icon' ? sizes[size] : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;