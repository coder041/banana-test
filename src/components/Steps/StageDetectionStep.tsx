import React from 'react';
import type { Stage } from '../../types';
import { stages } from '../../data/dummyData';
import { Tile } from '../UI/Tile';
import { NavigationButtons } from '../Wizard/NavigationButtons';
import './StageDetectionStep.css';

interface StageDetectionStepProps {
  selectedStage: Stage | null;
  onSelect: (stage: Stage) => void;
  onNext: () => void;
  onBack: () => void;
}

export const StageDetectionStep: React.FC<StageDetectionStepProps> = ({
  selectedStage,
  onSelect,
  onNext,
  onBack,
}) => {
  return (
    <div className="stage-detection-step">
      <div className="step-header">
        <h2 className="step-title">What best describes your current situation?</h2>
        <p className="step-description">
          This helps us recommend the right creative types for your goals.
        </p>
      </div>
      
      <div className="stage-tiles">
        {stages.map((stage) => (
          <Tile
            key={stage.id}
            title={stage.name}
            description={stage.description}
            icon={stage.icon}
            selected={selectedStage?.id === stage.id}
            onClick={() => onSelect(stage)}
          />
        ))}
      </div>
      
      <NavigationButtons
        onNext={onNext}
        onBack={onBack}
        showBack={true}
        nextDisabled={!selectedStage}
      />
    </div>
  );
};

