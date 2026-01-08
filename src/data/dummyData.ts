import type { Stage, CreativeType, Creative } from '../types';

export const stages: Stage[] = [
  {
    id: 'testing',
    name: "I'm just starting out",
    description: 'You\'re in the testing phase and exploring what works for your audience.',
    recommendedTypes: ['native-story', 'competitor-based'],
    icon: '🧪',
  },
  {
    id: 'persona-defined',
    name: 'I know my ideal customer',
    description: 'You have a clear understanding of your target audience and want to create targeted creatives.',
    recommendedTypes: ['native-story', 'ai-ugc', 'product-holding'],
    icon: '🎯',
  },
  {
    id: 'expansion',
    name: 'I want to reach new audiences',
    description: 'You\'re looking to expand beyond your current customer base and test new personas.',
    recommendedTypes: ['competitor-based', 'ugc-story', 'podcast-style'],
    icon: '🚀',
  },
  {
    id: 'scale',
    name: 'I have winning creatives',
    description: 'You have proven winners and want to scale or optimize them further.',
    recommendedTypes: ['native-story', 'ai-ugc', 'product-holding'],
    icon: '⭐',
  },
  {
    id: 'experimentation',
    name: 'I\'m exploring new formats',
    description: 'You want to test new creative formats and stay ahead of trends.',
    recommendedTypes: ['podcast-style', 'ugc-story', 'ai-ugc'],
    icon: '✨',
  },
];

export const creativeTypes: CreativeType[] = [
  {
    id: 'native-story',
    name: 'Native Story Images',
    category: 'image',
    description: 'Authentic, story-style images perfect for prospecting in e-commerce campaigns.',
    bestFor: ['testing', 'persona-defined', 'scale'],
    icon: '📸',
  },
  {
    id: 'competitor-based',
    name: 'Competitor-Based Images',
    category: 'image',
    description: 'Analyze competitor ads and create similar high-performing creatives.',
    bestFor: ['testing', 'expansion'],
    icon: '🔍',
  },
  {
    id: 'podcast-style',
    name: 'Podcast-Style Videos',
    category: 'video',
    description: 'Engaging video content in podcast format, great for educational and awareness campaigns.',
    bestFor: ['expansion', 'experimentation'],
    icon: '🎙️',
  },
  {
    id: 'ai-ugc',
    name: 'AI UGC Videos',
    category: 'video',
    description: 'User-generated content style videos created with AI, authentic and relatable.',
    bestFor: ['persona-defined', 'scale', 'experimentation'],
    icon: '👤',
  },
  {
    id: 'product-holding',
    name: 'Product Holding Videos',
    category: 'video',
    description: 'Showcase your product being held and used, perfect for product-focused campaigns.',
    bestFor: ['persona-defined', 'scale'],
    icon: '🤲',
  },
  {
    id: 'ugc-story',
    name: 'UGC Story Videos',
    category: 'video',
    description: 'Story-style videos without showing the product directly, focusing on lifestyle and emotion.',
    bestFor: ['expansion', 'experimentation'],
    icon: '📱',
  },
];

export const generateMockCreatives = (
  selectedTypes: string[],
  batchSize: number = 8
): Creative[] => {
  const creatives: Creative[] = [];
  const typesPerCreative = Math.ceil(batchSize / selectedTypes.length);
  
  selectedTypes.forEach((typeId) => {
    const type = creativeTypes.find(t => t.id === typeId);
    if (!type) return;
    
    for (let i = 0; i < typesPerCreative && creatives.length < batchSize; i++) {
      const dimensions = type.category === 'image' ? '1080x1920' : '1080x1920';
      const format = type.category === 'image' ? 'PNG' : 'MP4';
      
      creatives.push({
        id: `${typeId}-${i}-${Date.now()}`,
        type,
        thumbnail: `https://picsum.photos/seed/${typeId}-${i}/400/600`,
        url: `https://picsum.photos/seed/${typeId}-${i}/1080/1920`,
        metadata: {
          dimensions,
          format,
          generatedAt: new Date().toISOString(),
        },
      });
    }
  });
  
  return creatives.slice(0, batchSize);
};

export const getRecommendedTypesForStage = (stageId: string): string[] => {
  const stage = stages.find(s => s.id === stageId);
  return stage?.recommendedTypes || [];
};

export const getNextStepsForStage = (stageId: string): string[] => {
  const nextStepsMap: Record<string, string[]> = {
    testing: [
      'Test these creatives in your ad platform with small budgets',
      'Monitor performance metrics closely for the first 48 hours',
      'A/B test different variations to find what resonates',
    ],
    'persona-defined': [
      'Launch these targeted creatives to your known audience segments',
      'Compare performance against your existing winning creatives',
      'Scale the top performers with increased budget',
    ],
    expansion: [
      'Test these creatives on new audience segments',
      'Use lookalike audiences based on your best customers',
      'Monitor for new customer acquisition patterns',
    ],
    scale: [
      'Double down on these optimized creatives with increased budget',
      'Create variations of your top performers',
      'Expand to additional ad platforms and placements',
    ],
    experimentation: [
      'Test these new formats alongside your proven creatives',
      'Monitor engagement rates and creative fatigue',
      'Iterate based on early performance signals',
    ],
  };
  
  return nextStepsMap[stageId] || [];
};

