import React from 'react';
import './Input.css';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'url' | 'textarea';
  error?: string;
  className?: string;
  rows?: number;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  className = '',
  rows = 4,
}) => {
  const Component = type === 'textarea' ? 'textarea' : 'input';
  
  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <Component
        className={`input ${error ? 'input-error' : ''}`}
        type={type === 'textarea' ? undefined : type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={type === 'textarea' ? rows : undefined}
      />
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
};

