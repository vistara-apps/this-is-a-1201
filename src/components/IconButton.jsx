import React from 'react';

export function IconButton({ 
  icon: Icon, 
  label, 
  active = false, 
  disabled = false,
  onClick, 
  variant = 'default',
  tooltip,
  className = ''
}) {
  const baseClasses = 'flex flex-col items-center justify-center p-3 rounded-md transition-all text-xs font-medium';
  
  const variantClasses = {
    default: active 
      ? 'bg-accent text-white' 
      : 'bg-bg border border-border text-text hover:bg-border/50',
    danger: 'bg-red-50 border border-red-200 text-red-600 hover:bg-red-100'
  };

  const disabledClasses = disabled 
    ? 'opacity-50 cursor-not-allowed' 
    : 'cursor-pointer';

  return (
    <button
      onClick={disabled ? undefined : onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${disabledClasses} ${className}`}
      title={tooltip || label}
      disabled={disabled}
    >
      <Icon className="w-5 h-5 mb-1" />
      <span className="text-xs">{label}</span>
    </button>
  );
}