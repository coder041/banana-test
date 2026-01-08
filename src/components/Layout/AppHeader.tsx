import React from 'react';
import { useWizardStore } from '../../store/useWizardStore';
import { StepIndicator } from '../Wizard/StepIndicator';
import { DarkModeToggle } from './DarkModeToggle';
import { CopyConfigLink } from '../UI/CopyConfigLink';
import './AppHeader.css';

const STEP_LABELS = [
  'Welcome',
  'Your Stage',
  'Creative Types',
  'Configure',
  'Generating',
  'Results',
];

export const AppHeader: React.FC = () => {
  const currentStep = useWizardStore((state) => state.currentStep);
  const showIndicator = currentStep > 0 && currentStep < STEP_LABELS.length - 1;
  const showCopyLink = currentStep >= 2 && currentStep <= 4; // Show in config and generation steps

  return (
    <header className="app-header">
      <div className="app-header-content">
        {showIndicator && (
          <StepIndicator
            currentStep={currentStep}
            totalSteps={STEP_LABELS.length}
            stepLabels={STEP_LABELS}
          />
        )}
        <div className="app-header-actions">
          {showCopyLink && <CopyConfigLink />}
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
};

