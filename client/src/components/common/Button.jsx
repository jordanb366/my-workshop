export function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false,
  ...props 
}) {
  const baseStyles = 'font-medium rounded-lg transition-colors duration-200 font-semibold';
  
  const variants = {
    primary: 'bg-accent-default text-white hover:bg-accent-hover active:bg-accent-default',
    secondary: 'bg-bg-surface border border-border-light text-text-primary hover:bg-bg-surface hover:border-text-secondary active:bg-bg-primary',
    ghost: 'text-text-primary hover:bg-bg-surface active:text-accent-default',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
