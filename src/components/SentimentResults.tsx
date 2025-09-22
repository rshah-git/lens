import React from 'react';
import { TrendingUp, TrendingDown, Minus, BarChart3, Download } from 'lucide-react';
import { AnalysisData } from './SentimentAnalyzer';

interface SentimentResultsProps {
  data: AnalysisData;
}

const SentimentResults: React.FC<SentimentResultsProps> = ({ data }) => {
  const { sentiments } = data;
  
  const total = sentiments.positive.length + sentiments.negative.length + sentiments.neutral.length;
  const positivePercent = total > 0 ? (sentiments.positive.length / total * 100) : 0;
  const negativePercent = total > 0 ? (sentiments.negative.length / total * 100) : 0;
  const neutralPercent = total > 0 ? (sentiments.neutral.length / total * 100) : 0;

  const getOverallSentiment = () => {
    if (positivePercent > negativePercent && positivePercent > neutralPercent) {
      return { label: 'Positive', color: 'text-emerald-400', icon: TrendingUp };
    } else if (negativePercent > positivePercent && negativePercent > neutralPercent) {
      return { label: 'Negative', color: 'text-red-400', icon: TrendingDown };
    } else {
      return { label: 'Neutral', color: 'text-slate-400', icon: Minus };
    }
  };

  const overall = getOverallSentiment();
  const OverallIcon = overall.icon;

  const exportResults = () => {
    const results = {
      analysis: {
        overall: overall.label,
        percentages: {
          positive: Math.round(positivePercent),
          negative: Math.round(negativePercent),
          neutral: Math.round(neutralPercent)
        },
        totalWords: total
      },
      sentiments: {
        positive: sentiments.positive.slice(0, 10),
        negative: sentiments.negative.slice(0, 10),
        neutral: sentiments.neutral.slice(0, 10)
      },
      metadata: {
        inputType: data.inputType,
        analyzedAt: new Date().toISOString()
      }
    };
    
    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sentiment-analysis.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Sentiment Analysis</h3>
        <button
          onClick={exportResults}
          className="flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors text-sm"
        >
          <Download className="h-4 w-4 mr-2" />
          Export
        </button>
      </div>

      {/* Overall Sentiment */}
      <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-white">Overall Sentiment</h4>
          <div className="flex items-center">
            <OverallIcon className={`h-6 w-6 ${overall.color} mr-2`} />
            <span className={`text-xl font-bold ${overall.color}`}>{overall.label}</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-emerald-400 font-medium">Positive</span>
            <span className="text-emerald-400">{Math.round(positivePercent)}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div 
              className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${positivePercent}%` }}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-red-400 font-medium">Negative</span>
            <span className="text-red-400">{Math.round(negativePercent)}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div 
              className="bg-red-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${negativePercent}%` }}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-medium">Neutral</span>
            <span className="text-slate-400">{Math.round(neutralPercent)}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div 
              className="bg-slate-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${neutralPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="space-y-4">
        {sentiments.positive.length > 0 && (
          <div className="bg-emerald-900/20 border border-emerald-500/20 rounded-xl p-4">
            <h4 className="text-emerald-400 font-semibold mb-3 flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Positive Words ({sentiments.positive.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {sentiments.positive.slice(0, 8).map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm font-medium"
                >
                  {item.word} (+{Math.abs(item.score).toFixed(1)})
                </span>
              ))}
            </div>
          </div>
        )}

        {sentiments.negative.length > 0 && (
          <div className="bg-red-900/20 border border-red-500/20 rounded-xl p-4">
            <h4 className="text-red-400 font-semibold mb-3 flex items-center">
              <TrendingDown className="h-4 w-4 mr-2" />
              Negative Words ({sentiments.negative.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {sentiments.negative.slice(0, 8).map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm font-medium"
                >
                  {item.word} ({item.score.toFixed(1)})
                </span>
              ))}
            </div>
          </div>
        )}

        {sentiments.neutral.length > 0 && (
          <div className="bg-slate-800/50 border border-slate-600/50 rounded-xl p-4">
            <h4 className="text-slate-400 font-semibold mb-3 flex items-center">
              <Minus className="h-4 w-4 mr-2" />
              Neutral Words ({sentiments.neutral.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {sentiments.neutral.slice(0, 8).map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-slate-600/30 text-slate-300 rounded-full text-sm font-medium"
                >
                  {item.word}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SentimentResults;