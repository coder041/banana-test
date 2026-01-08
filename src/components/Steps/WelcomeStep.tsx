import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../UI/Button';
import './WelcomeStep.css';

interface WelcomeStepProps {
  onNext: () => void;
}

export const WelcomeStep: React.FC<WelcomeStepProps> = ({ onNext }) => {
  return (
    <div className="welcome-step">
      <motion.div
        className="welcome-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="welcome-icon"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          🎨
        </motion.div>
        <motion.h1
          className="welcome-title"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Create AI-Powered Ad Creatives
        </motion.h1>
        <motion.p
          className="welcome-subtitle"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Generate high-performing ad creatives tailored to your marketing stage and goals.
          From testing to scaling, we'll guide you every step of the way.
        </motion.p>
      </motion.div>
      <motion.div
        className="welcome-cta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Button variant="primary" size="lg" onClick={onNext}>
          Create Your First Batch
        </Button>
        <p className="welcome-hint">Takes less than 2 minutes</p>
      </motion.div>
    </div>
  );
};

