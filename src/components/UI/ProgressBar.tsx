import React from 'react';
import './ProgressBar.css';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  label,
  className = '',
}) => {
  return (
    <div className={`progress-bar-wrapper ${className}`}>
      {label && <div className="progress-bar-label">{label}</div>}
      <div className="progress-bar">
        <div 
          className="progress-bar-fill"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
      <div className="progress-bar-percentage">{Math.round(progress)}%</div>
    </div>
  );
};

