import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Creative } from '../../types';
import { generateMockCreatives } from '../../data/dummyData';
import { ProgressBar } from '../UI/ProgressBar';
import { useWizardStore } from '../../store/useWizardStore';
import './GenerationStep.css';

interface GenerationStepProps {
  selectedTypes: string[];
  configuration: {
    batchSize: number;
  };
  onComplete: (creatives: Creative[]) => void;
}

// This component can also use Zustand directly, but keeping props for flexibility

const STATUS_MESSAGES = [
  'Analyzing your requirements...',
  'Researching competitor ads...',
  'Generating creative concepts...',
  'Optimizing for your audience...',
  'Finalizing your batch...',
];

export const GenerationStep: React.FC<GenerationStepProps> = ({
  selectedTypes,
  configuration,
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [currentStatus, setCurrentStatus] = useState(0);
  const nextStep = useWizardStore((state) => state.nextStep);

  useEffect(() => {
    const duration = 3000; // 3 seconds total
    const interval = 50;
    const increment = (100 / duration) * interval;
    const statusInterval = duration / STATUS_MESSAGES.length;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + increment;
      });
    }, interval);

    const statusTimer = setInterval(() => {
      setCurrentStatus((prev) => {
        if (prev >= STATUS_MESSAGES.length - 1) {
          clearInterval(statusTimer);
          return prev;
        }
        return prev + 1;
      });
    }, statusInterval);

    const completeTimer = setTimeout(() => {
      const creatives = generateMockCreatives(selectedTypes, configuration.batchSize);
      onComplete(creatives);
      nextStep();
    }, duration);

    return () => {
      clearInterval(progressTimer);
      clearInterval(statusTimer);
      clearTimeout(completeTimer);
    };
  }, [selectedTypes, configuration, onComplete]);

  return (
    <div className="generation-step">
      <motion.div
        className="generation-content"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="generation-icon"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="spinner" />
        </motion.div>
        <motion.h2
          className="generation-title"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Creating your batch
        </motion.h2>
        <motion.p
          key={currentStatus}
          className="generation-status"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {STATUS_MESSAGES[currentStatus]}
        </motion.p>
        <div className="generation-progress">
          <ProgressBar progress={progress} />
        </div>
        <motion.p
          className="generation-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Generating {configuration.batchSize} creatives across {selectedTypes.length} type{selectedTypes.length !== 1 ? 's' : ''}
        </motion.p>
      </motion.div>
    </div>
  );
};

