import { useState, useEffect } from 'react';
import type { WizardState } from '../types';

const STORAGE_KEY = 'ai-creative-wizard-state';

const initialState: WizardState = {
  currentStep: 0,
  completedSteps: [],
  selectedStage: null,
  selectedTypes: [],
  configuration: {
    competitorUrls: [],
    productDescription: '',
    brandColors: [],
    targetAudience: '',
    batchSize: 8,
  },
  generatedCreatives: [],
};

export const useWizard = () => {
  const [state, setState] = useState<WizardState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialState;
      }
    }
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const updateState = (updates: Partial<WizardState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: prev.currentStep + 1,
      completedSteps: [...prev.completedSteps, prev.currentStep],
    }));
  };

  const previousStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(0, prev.currentStep - 1),
    }));
  };

  const goToStep = (step: number) => {
    setState(prev => ({
      ...prev,
      currentStep: step,
    }));
  };

  const reset = () => {
    setState(initialState);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    state,
    updateState,
    nextStep,
    previousStep,
    goToStep,
    reset,
  };
};

