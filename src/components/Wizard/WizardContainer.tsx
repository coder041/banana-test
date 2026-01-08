import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWizardStore } from '../../store/useWizardStore';
import { AppHeader } from '../Layout/AppHeader';
import { WelcomeStep } from '../Steps/WelcomeStep';
import { StageDetectionStep } from '../Steps/StageDetectionStep';
import { CreativeTypeStep } from '../Steps/CreativeTypeStep';
import { ConfigurationStep } from '../Steps/ConfigurationStep';
import { GenerationStep } from '../Steps/GenerationStep';
import { ResultsStep } from '../Steps/ResultsStep';
import './WizardContainer.css';

export const WizardContainer: React.FC = () => {
  const currentStep = useWizardStore((state) => state.currentStep);
  const selectedStage = useWizardStore((state) => state.selectedStage);
  const selectedTypes = useWizardStore((state) => state.selectedTypes);
  const configuration = useWizardStore((state) => state.configuration);
  const generatedCreatives = useWizardStore((state) => state.generatedCreatives);
  
  const setSelectedStage = useWizardStore((state) => state.setSelectedStage);
  const setSelectedTypes = useWizardStore((state) => state.setSelectedTypes);
  const setConfiguration = useWizardStore((state) => state.setConfiguration);
  const setGeneratedCreatives = useWizardStore((state) => state.setGeneratedCreatives);
  const nextStep = useWizardStore((state) => state.nextStep);
  const previousStep = useWizardStore((state) => state.previousStep);
  const goToStep = useWizardStore((state) => state.goToStep);
  const reset = useWizardStore((state) => state.reset);

  // Handle config link on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const configParam = params.get('config');
    if (configParam) {
      try {
        const config = JSON.parse(atob(configParam));
        if (config.stage) {
          // You'd need to find the stage object here
          // For now, we'll just clear the param
          window.history.replaceState({}, '', window.location.pathname);
        }
      } catch (e) {
        console.error('Invalid config parameter');
      }
    }
  }, []);

  const stepVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onNext={nextStep} />;
      case 1:
        return (
          <StageDetectionStep
            selectedStage={selectedStage}
            onSelect={setSelectedStage}
            onNext={nextStep}
            onBack={previousStep}
          />
        );
      case 2:
        return (
          <CreativeTypeStep
            selectedTypes={selectedTypes}
            selectedStage={selectedStage}
            onSelect={setSelectedTypes}
            onNext={nextStep}
            onBack={previousStep}
          />
        );
      case 3:
        return (
          <ConfigurationStep
            configuration={configuration}
            selectedTypes={selectedTypes}
            onUpdate={setConfiguration}
            onNext={nextStep}
            onBack={previousStep}
            onSkip={nextStep}
          />
        );
      case 4:
        return (
          <GenerationStep
            selectedTypes={selectedTypes}
            configuration={configuration}
            onComplete={setGeneratedCreatives}
          />
        );
      case 5:
        return (
          <ResultsStep
            creatives={generatedCreatives}
            selectedStage={selectedStage}
            onReset={reset}
            onGenerateMore={() => goToStep(2)}
          />
        );
      default:
        return <WelcomeStep onNext={nextStep} />;
    }
  };

  return (
    <div className="wizard-container">
      <AppHeader />
      <div className="wizard-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="wizard-step-wrapper"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
