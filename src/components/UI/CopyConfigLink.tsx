import React, { useState } from 'react';
import { useWizardStore } from '../../store/useWizardStore';
import { Button } from './Button';
import './CopyConfigLink.css';

export const CopyConfigLink: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const getConfigLink = useWizardStore((state) => state.getConfigLink);

  const handleCopy = async () => {
    try {
      const link = getConfigLink();
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="copy-config-link">
      <Button
        variant="tertiary"
        size="sm"
        onClick={handleCopy}
        className="copy-button"
      >
        {copied ? (
          <>
            <span className="copy-icon">✓</span>
            <span>Copied!</span>
          </>
        ) : (
          <>
            <span className="copy-icon">🔗</span>
            <span>Copy Config Link</span>
          </>
        )}
      </Button>
    </div>
  );
};

