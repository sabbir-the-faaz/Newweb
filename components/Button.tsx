import React from 'react';
import { Link } from 'react-router-dom';
import { Loader } from 'lucide-react';

interface ButtonProps {
  to?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  isLoading?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  to, 
  onClick, 
  children, 
  variant = 'primary', 
  className = '', 
  type = 'button',
  isLoading = false,
  disabled = false
}) => {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all transform hover:scale-105 duration-300";
  
  const variantClasses = {
    primary: "bg-primary text-slate-900 hover:bg-primary-dark focus:ring-primary",
    secondary: "bg-surface text-text-heading hover:bg-zinc-700 focus:ring-zinc-600",
  };

  const disabledClasses = "opacity-60 cursor-not-allowed";

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className} ${disabled || isLoading ? disabledClasses : ''}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses} disabled={disabled || isLoading}>
      {isLoading ? (
        <>
          <Loader className="animate-spin -ml-1 mr-3 h-5 w-5" />
          Processing...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;