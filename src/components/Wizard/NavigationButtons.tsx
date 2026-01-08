import React from 'react';
import { Button } from '../UI/Button';
import './NavigationButtons.css';

interface NavigationButtonsProps {
  onNext: () => void;
  onBack?: () => void;
  onSkip?: () => void;
  nextLabel?: string;
  backLabel?: string;
  skipLabel?: string;
  showBack?: boolean;
  showSkip?: boolean;
  nextDisabled?: boolean;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onNext,
  onBack,
  onSkip,
  nextLabel = 'Continue',
  backLabel = 'Back',
  skipLabel = 'Skip',
  showBack = false,
  showSkip = false,
  nextDisabled = false,
}) => {
  return (
    <div className="navigation-buttons">
      <div className="navigation-buttons-left">
        {showBack && onBack && (
          <Button variant="tertiary" onClick={onBack}>
            {backLabel}
          </Button>
        )}
        {showSkip && onSkip && (
          <Button variant="tertiary" onClick={onSkip}>
            {skipLabel}
          </Button>
        )}
      </div>
      <div className="navigation-buttons-right">
        <Button variant="primary" onClick={onNext} disabled={nextDisabled}>
          {nextLabel}
        </Button>
      </div>
    </div>
  );
};

