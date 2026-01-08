import React, { useState, useEffect } from 'react';
import { Input } from '../UI/Input';
import { Card } from '../UI/Card';
import { NavigationButtons } from '../Wizard/NavigationButtons';
import { CopyConfigLink } from '../UI/CopyConfigLink';
import { creativeTypes } from '../../data/dummyData';
import './ConfigurationStep.css';

interface Configuration {
  competitorUrls: string[];
  productDescription: string;
  brandColors: string[];
  targetAudience: string;
  batchSize: number;
}

interface ConfigurationStepProps {
  configuration: Configuration;
  selectedTypes: string[];
  onUpdate: (config: Configuration) => void;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export const ConfigurationStep: React.FC<ConfigurationStepProps> = ({
  configuration,
  selectedTypes,
  onUpdate,
  onNext,
  onBack,
  onSkip,
}) => {
  const [localConfig, setLocalConfig] = useState(configuration);
  const needsCompetitorUrls = selectedTypes.some(id => 
    creativeTypes.find(t => t.id === id)?.id === 'competitor-based'
  );

  const updateField = (field: keyof Configuration, value: any) => {
    const updated = { ...localConfig, [field]: value };
    setLocalConfig(updated);
    onUpdate(updated);
  };

  const addCompetitorUrl = () => {
    updateField('competitorUrls', [...localConfig.competitorUrls, '']);
  };

  const updateCompetitorUrl = (index: number, value: string) => {
    const updated = [...localConfig.competitorUrls];
    updated[index] = value;
    updateField('competitorUrls', updated);
  };

  const removeCompetitorUrl = (index: number) => {
    const updated = localConfig.competitorUrls.filter((_, i) => i !== index);
    updateField('competitorUrls', updated);
  };

  useEffect(() => {
    if (needsCompetitorUrls && localConfig.competitorUrls.length === 0) {
      updateField('competitorUrls', ['']);
    }
  }, [needsCompetitorUrls]);

  return (
    <div className="configuration-step">
      <div className="step-header">
        <h2 className="step-title">Configure your creatives</h2>
        <p className="step-description">
          Customize your batch generation. You can skip this step to use smart defaults.
        </p>
      </div>

      <div className="configuration-form">
        {needsCompetitorUrls && (
          <Card className="config-section">
            <h3 className="config-section-title">Competitor URLs</h3>
            <p className="config-section-description">
              Add URLs of competitor ads you'd like to analyze and learn from.
            </p>
            {localConfig.competitorUrls.map((url, index) => (
              <div key={index} className="competitor-url-row">
                <Input
                  type="url"
                  placeholder="https://example.com/ad"
                  value={url}
                  onChange={(value) => updateCompetitorUrl(index, value)}
                />
                <button
                  className="remove-button"
                  onClick={() => removeCompetitorUrl(index)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button className="add-button" onClick={addCompetitorUrl}>
              + Add URL
            </button>
          </Card>
        )}

        <Card className="config-section">
          <h3 className="config-section-title">Product Description</h3>
          <p className="config-section-description">
            Describe your product or service to help generate more relevant creatives.
          </p>
          <Input
            type="textarea"
            placeholder="Enter a brief description of your product..."
            value={localConfig.productDescription}
            onChange={(value) => updateField('productDescription', value)}
            rows={4}
          />
        </Card>

        <Card className="config-section">
          <h3 className="config-section-title">Target Audience</h3>
          <p className="config-section-description">
            Who are you trying to reach? This helps tailor the creative style.
          </p>
          <Input
            type="textarea"
            placeholder="Describe your target audience..."
            value={localConfig.targetAudience}
            onChange={(value) => updateField('targetAudience', value)}
            rows={3}
          />
        </Card>

        <Card className="config-section">
          <h3 className="config-section-title">Batch Size</h3>
          <p className="config-section-description">
            How many creatives would you like to generate?
          </p>
          <div className="batch-size-selector">
            {[4, 6, 8, 10, 12].map((size) => (
              <button
                key={size}
                className={`batch-size-option ${localConfig.batchSize === size ? 'selected' : ''}`}
                onClick={() => updateField('batchSize', size)}
              >
                {size}
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="configuration-actions">
        <CopyConfigLink />
        <NavigationButtons
          onNext={onNext}
          onBack={onBack}
          onSkip={onSkip}
          showBack={true}
          showSkip={true}
          skipLabel="Use Defaults"
        />
      </div>
    </div>
  );
};

