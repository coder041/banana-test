import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WizardState, Stage, Creative } from '../types';

interface WizardStore extends WizardState {
  // Actions
  setCurrentStep: (step: number) => void;
  setSelectedStage: (stage: Stage | null) => void;
  setSelectedTypes: (types: string[]) => void;
  setConfiguration: (config: Partial<WizardState['configuration']>) => void;
  setGeneratedCreatives: (creatives: Creative[]) => void;
  nextStep: () => void;
  previousStep: () => void;
  goToStep: (step: number) => void;
  reset: () => void;
  getConfigLink: () => string;
}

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

export const useWizardStore = create<WizardStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setCurrentStep: (step) => set({ currentStep: step }),
      
      setSelectedStage: (stage) => set({ selectedStage: stage }),
      
      setSelectedTypes: (types) => set({ selectedTypes: types }),
      
      setConfiguration: (config) =>
        set((state) => ({
          configuration: { ...state.configuration, ...config },
        })),
      
      setGeneratedCreatives: (creatives) => set({ generatedCreatives: creatives }),
      
      nextStep: () =>
        set((state) => ({
          currentStep: state.currentStep + 1,
          completedSteps: [...state.completedSteps, state.currentStep],
        })),
      
      previousStep: () =>
        set((state) => ({
          currentStep: Math.max(0, state.currentStep - 1),
        })),
      
      goToStep: (step) => set({ currentStep: step }),
      
      reset: () => set(initialState),
      
      getConfigLink: () => {
        const state = get();
        const config = {
          stage: state.selectedStage?.id,
          types: state.selectedTypes,
          config: state.configuration,
        };
        const encoded = btoa(JSON.stringify(config));
        return `${window.location.origin}${window.location.pathname}?config=${encoded}`;
      },
    }),
    {
      name: 'ai-creative-wizard-storage',
    }
  )
);

