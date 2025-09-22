import React, { useEffect, useRef, useState } from 'react';
import { Cloud } from 'lucide-react';

interface WordCloudProps {
  words: Array<{ text: string; weight: number; sentiment: 'positive' | 'negative' | 'neutral' }>;
}

const WordCloudViz: React.FC<WordCloudProps> = ({ words }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);

  const getSentimentColor = (sentiment: 'positive' | 'negative' | 'neutral') => {
    switch (sentiment) {
      case 'positive':
        return 'text-emerald-400 hover:text-emerald-300';
      case 'negative':
        return 'text-red-400 hover:text-red-300';
      default:
        return 'text-slate-400 hover:text-slate-300';
    }
  };

  const getWordSize = (weight: number, maxWeight: number) => {
    const minSize = 14;
    const maxSize = 48;
    const normalizedWeight = weight / maxWeight;
    return Math.floor(minSize + (maxSize - minSize) * normalizedWeight);
  };

  const maxWeight = Math.max(...words.map(w => w.weight));

  return (
    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center">
          <Cloud className="h-5 w-5 mr-2" />
          Sentiment Word Cloud
        </h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-emerald-500 rounded mr-2"></div>
            <span className="text-slate-400">Positive</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
            <span className="text-slate-400">Negative</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-slate-500 rounded mr-2"></div>
            <span className="text-slate-400">Neutral</span>
          </div>
        </div>
      </div>
      
      <div 
        ref={containerRef}
        className="min-h-[300px] flex flex-wrap items-center justify-center gap-2 p-4 bg-slate-900/30 rounded-lg"
        style={{ lineHeight: '1.2' }}
      >
        {words.map((word, index) => (
          <span
            key={`${word.text}-${index}`}
            className={`
              font-bold cursor-pointer transition-all duration-200 hover:scale-110 select-none
              ${getSentimentColor(word.sentiment)}
              ${hoveredWord === word.text ? 'opacity-100 scale-110' : 'opacity-80'}
            `}
            style={{ 
              fontSize: `${getWordSize(word.weight, maxWeight)}px`,
              margin: '2px',
              display: 'inline-block',
              transform: `rotate(${Math.random() * 20 - 10}deg)`,
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
            onMouseEnter={() => setHoveredWord(word.text)}
            onMouseLeave={() => setHoveredWord(null)}
            title={`${word.text} (${word.sentiment}, weight: ${word.weight.toFixed(1)})`}
          >
            {word.text}
          </span>
        ))}
      </div>
      
      {hoveredWord && (
        <div className="mt-4 p-3 bg-slate-900/50 rounded-lg border border-slate-600">
          <p className="text-slate-300 text-sm">
            <strong className="text-white">{hoveredWord}</strong> - 
            {words.find(w => w.text === hoveredWord)?.sentiment} sentiment with weight{' '}
            {words.find(w => w.text === hoveredWord)?.weight.toFixed(1)}
          </p>
        </div>
      )}
    </div>
  );
};

export default WordCloudViz;