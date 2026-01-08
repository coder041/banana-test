export interface Creative {
  id: string;
  type: CreativeType;
  thumbnail: string;
  url: string;
  metadata: {
    dimensions: string;
    format: string;
    generatedAt: string;
  };
}

export interface Stage {
  id: string;
  name: string;
  description: string;
  recommendedTypes: string[];
  icon: string;
}

export interface CreativeType {
  id: string;
  name: string;
  category: 'image' | 'video';
  description: string;
  bestFor: string[];
  icon: string;
}

export interface WizardState {
  currentStep: number;
  completedSteps: number[];
  selectedStage: Stage | null;
  selectedTypes: string[];
  configuration: {
    competitorUrls: string[];
    productDescription: string;
    brandColors: string[];
    targetAudience: string;
    batchSize: number;
  };
  generatedCreatives: Creative[];
}

export type WizardStep = 
  | 'welcome'
  | 'stage-detection'
  | 'creative-type'
  | 'configuration'
  | 'generation'
  | 'results';

