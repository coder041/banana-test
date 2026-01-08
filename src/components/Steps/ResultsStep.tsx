import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Creative, Stage } from '../../types';
import { getNextStepsForStage } from '../../data/dummyData';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { CopyConfigLink } from '../UI/CopyConfigLink';
import './ResultsStep.css';

interface ResultsStepProps {
  creatives: Creative[];
  selectedStage: Stage | null;
  onReset: () => void;
  onGenerateMore: () => void;
}

export const ResultsStep: React.FC<ResultsStepProps> = ({
  creatives,
  selectedStage,
  onReset,
  onGenerateMore,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string | 'all'>('all');
  
  const uniqueTypes = useMemo(() => {
    const types = new Set(creatives.map(c => c.type.id));
    return Array.from(types);
  }, [creatives]);

  const filteredCreatives = useMemo(() => {
    if (selectedFilter === 'all') return creatives;
    return creatives.filter(c => c.type.id === selectedFilter);
  }, [creatives, selectedFilter]);

  const nextSteps = selectedStage ? getNextStepsForStage(selectedStage.id) : [];

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    creatives.forEach(c => {
      counts[c.type.name] = (counts[c.type.name] || 0) + 1;
    });
    return counts;
  }, [creatives]);

  return (
    <div className="results-step">
      <div className="results-header">
        <h2 className="results-title">Your creatives are ready!</h2>
        <p className="results-subtitle">
          We've generated {creatives.length} creatives tailored to your goals.
        </p>
      </div>

      {uniqueTypes.length > 1 && (
        <div className="results-filters">
          <button
            className={`filter-button ${selectedFilter === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedFilter('all')}
          >
            All ({creatives.length})
          </button>
          {uniqueTypes.map(typeId => {
            const type = creatives.find(c => c.type.id === typeId)?.type;
            const count = creatives.filter(c => c.type.id === typeId).length;
            return (
              <button
                key={typeId}
                className={`filter-button ${selectedFilter === typeId ? 'active' : ''}`}
                onClick={() => setSelectedFilter(typeId)}
              >
                {type?.name} ({count})
              </button>
            );
          })}
        </div>
      )}

      <div className="results-gallery">
        {filteredCreatives.map((creative, index) => (
          <motion.div
            key={creative.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <Card className="creative-card" hover>
                <div className="creative-thumbnail">
                  <img src={creative.thumbnail} alt={creative.type.name} />
                  <div className="creative-overlay">
                    <div className="creative-badge">
                      <span className="creative-badge-icon">
                        {creative.type.category === 'video' ? '▶️' : '📸'}
                      </span>
                      <span className="creative-badge-text">{creative.type.name}</span>
                    </div>
                    <div className="creative-metadata">
                      <span className="creative-format">{creative.metadata.format}</span>
                      <span className="creative-dimensions">{creative.metadata.dimensions}</span>
                    </div>
                  </div>
                </div>
                <div className="creative-footer">
                  <div className="creative-info">
                    <span className="creative-type-label">{creative.type.category}</span>
                  </div>
                  <div className="creative-actions">
                    <button className="creative-action-button secondary">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 2V10M8 10L5 7M8 10L11 7M3 10V13H13V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Download
                    </button>
                    <button className="creative-action-button primary">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 2L10 6H14L11 9L13 13L8 10L3 13L5 9L2 6H6L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Use
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="results-summary">
        <Card>
          <h3 className="summary-title">Batch Summary</h3>
          <div className="summary-stats">
            {Object.entries(typeCounts).map(([type, count]) => (
              <div key={type} className="summary-stat">
                <span className="stat-value">{count}</span>
                <span className="stat-label">{type}</span>
              </div>
            ))}
          </div>
        </Card>

        {nextSteps.length > 0 && (
          <Card>
            <h3 className="summary-title">Recommended Next Steps</h3>
            <ul className="next-steps-list">
              {nextSteps.map((step, index) => (
                <li key={index} className="next-step-item">
                  {step}
                </li>
              ))}
            </ul>
          </Card>
        )}

        <div className="results-actions">
          <CopyConfigLink />
          <div className="results-actions-buttons">
            <Button variant="secondary" onClick={onGenerateMore}>
              Generate More
            </Button>
            <Button variant="primary" onClick={onReset}>
              Start New Batch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

