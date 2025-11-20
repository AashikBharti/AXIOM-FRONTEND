import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  size = 'md', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-axiom-accent disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-axiom-accent text-white hover:bg-blue-600",
    secondary: "bg-axiom-surface hover:bg-axiom-surfaceHover text-white border border-axiom-border",
    outline: "border border-axiom-border text-axiom-text hover:text-white hover:border-white/30",
    ghost: "text-axiom-text hover:text-white hover:bg-white/5",
    icon: "bg-axiom-surface hover:bg-axiom-surfaceHover text-white border border-axiom-border",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5",
    md: "text-sm px-4 py-2",
    lg: "text-base px-6 py-3",
    icon: "p-2.5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
