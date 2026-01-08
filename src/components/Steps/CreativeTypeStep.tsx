import React, { useState, useEffect } from 'react';
import type { Stage } from '../../types';
import { creativeTypes, getRecommendedTypesForStage } from '../../data/dummyData';
import { Tile } from '../UI/Tile';
import { NavigationButtons } from '../Wizard/NavigationButtons';
import './CreativeTypeStep.css';

interface CreativeTypeStepProps {
  selectedTypes: string[];
  selectedStage: Stage | null;
  onSelect: (types: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export const CreativeTypeStep: React.FC<CreativeTypeStepProps> = ({
  selectedTypes,
  selectedStage,
  onSelect,
  onNext,
  onBack,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const recommendedTypes = selectedStage ? getRecommendedTypesForStage(selectedStage.id) : [];

  useEffect(() => {
    if (selectedStage && selectedTypes.length === 0 && recommendedTypes.length > 0) {
      onSelect(recommendedTypes);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStage?.id]);

  const toggleType = (typeId: string) => {
    if (selectedTypes.includes(typeId)) {
      onSelect(selectedTypes.filter(id => id !== typeId));
    } else {
      onSelect([...selectedTypes, typeId]);
    }
  };

  const imageTypes = creativeTypes.filter(t => t.category === 'image');
  const videoTypes = creativeTypes.filter(t => t.category === 'video');

  return (
    <div className="creative-type-step">
      <div className="step-header">
        <h2 className="step-title">Choose your creative types</h2>
        <p className="step-description">
          Select one or more types to generate. We've pre-selected recommendations based on your stage.
        </p>
      </div>

      {imageTypes.length > 0 && (
        <div className="creative-type-section">
          <h3 className="section-title">Images</h3>
          <div className="creative-type-tiles">
            {imageTypes.map((type) => (
              <Tile
                key={type.id}
                title={type.name}
                description={type.description}
                icon={type.icon}
                selected={selectedTypes.includes(type.id)}
                recommended={recommendedTypes.includes(type.id)}
                onClick={() => toggleType(type.id)}
              />
            ))}
          </div>
        </div>
      )}

      {videoTypes.length > 0 && (
        <div className="creative-type-section">
          <h3 className="section-title">Videos</h3>
          <div className="creative-type-tiles">
            {videoTypes.map((type) => (
              <Tile
                key={type.id}
                title={type.name}
                description={type.description}
                icon={type.icon}
                selected={selectedTypes.includes(type.id)}
                recommended={recommendedTypes.includes(type.id)}
                onClick={() => toggleType(type.id)}
              />
            ))}
          </div>
        </div>
      )}

      <div className="advanced-toggle">
        <button
          className="advanced-toggle-button"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          {showAdvanced ? 'Hide' : 'Show'} Advanced Options
        </button>
        {showAdvanced && (
          <div className="advanced-options">
            <p className="advanced-note">
              Advanced options coming soon. For now, all creatives are optimized with smart defaults.
            </p>
          </div>
        )}
      </div>

      <NavigationButtons
        onNext={onNext}
        onBack={onBack}
        showBack={true}
        nextDisabled={selectedTypes.length === 0}
      />
    </div>
  );
};

