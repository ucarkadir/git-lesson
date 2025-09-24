/**
 * Button Component - Reusable button component with multiple variants
 * @fileoverview A flexible button component with TypeScript support
 */

import React, { ButtonHTMLAttributes, forwardRef } from 'react';

/**
 * Button variant types
 * @typedef {'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'ghost'} ButtonVariant
 */
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'ghost';

/**
 * Button size types
 * @typedef {'small' | 'medium' | 'large'} ButtonSize
 */
export type ButtonSize = 'small' | 'medium' | 'large';

/**
 * Button component props interface
 * @interface ButtonProps
 * @extends ButtonHTMLAttributes<HTMLButtonElement>
 */
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  /** Button variant that determines the visual style */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Whether the button is in a loading state */
  loading?: boolean;
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Icon to display before the button text */
  leftIcon?: React.ReactNode;
  /** Icon to display after the button text */
  rightIcon?: React.ReactNode;
  /** Full width button */
  fullWidth?: boolean;
  /** Custom CSS class name */
  className?: string;
  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Children elements */
  children: React.ReactNode;
}

/**
 * Button component with multiple variants and sizes
 * @component
 * @param {ButtonProps} props - Button component props
 * @returns {JSX.Element} Rendered button element
 * 
 * @example
 * // Basic usage
 * <Button onClick={() => console.log('clicked')}>
 *   Click me
 * </Button>
 * 
 * @example
 * // With variant and size
 * <Button variant="primary" size="large">
 *   Primary Button
 * </Button>
 * 
 * @example
 * // With icons and loading state
 * <Button 
 *   variant="success" 
 *   loading={isSubmitting}
 *   leftIcon={<SaveIcon />}
 * >
 *   Save Changes
 * </Button>
 * 
 * @example
 * // Full width danger button
 * <Button 
 *   variant="danger" 
 *   fullWidth
 *   onClick={handleDelete}
 * >
 *   Delete Account
 * </Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'medium',
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    className = '',
    onClick,
    children,
    ...props
  }, ref) => {
    // Base classes
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    // Variant classes
    const variantClasses = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
      secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
      danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
      success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
      warning: 'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500',
      ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500'
    };
    
    // Size classes
    const sizeClasses = {
      small: 'px-3 py-1.5 text-sm',
      medium: 'px-4 py-2 text-base',
      large: 'px-6 py-3 text-lg'
    };
    
    // Width classes
    const widthClasses = fullWidth ? 'w-full' : '';
    
    // Combine all classes
    const buttonClasses = [
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      widthClasses,
      className
    ].filter(Boolean).join(' ');
    
    const isDisabled = disabled || loading;
    
    return (
      <button
        ref={ref}
        className={buttonClasses}
        disabled={isDisabled}
        onClick={onClick}
        {...props}
      >
        {loading && (
          <svg 
            className="animate-spin -ml-1 mr-2 h-4 w-4" 
            fill="none" 
            viewBox="0 0 24 24"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        
        {!loading && leftIcon && (
          <span className="mr-2">{leftIcon}</span>
        )}
        
        {children}
        
        {!loading && rightIcon && (
          <span className="ml-2">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;