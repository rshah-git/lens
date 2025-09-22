import React, { useState, useCallback } from 'react';
import { Send, Loader2, AlertCircle } from 'lucide-react';
import InputForm from './InputForm';
import SentimentResults from './SentimentResults';
import WordCloudViz from './WordCloudViz';
import { analyzeSentiment, SentimentResult } from '../utils/sentimentAnalysis';

export interface AnalysisData {
  originalText: string;
  sentiments: SentimentResult;
  wordCloudData: Array<{ text: string; weight: number; sentiment: 'positive' | 'negative' | 'neutral' }>;
  inputType: 'text';
}

const SentimentAnalyzer: React.FC = () => {
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleAnalysis = useCallback(async (input: string, type: 'text') => {
    setLoading(true);
    setError('');
    setAnalysisData(null);

    try {
      const textToAnalyze = input;

      const sentiments = analyzeSentiment(textToAnalyze);
      const wordCloudData = generateWordCloudData(sentiments);
      
      setAnalysisData({
        originalText: textToAnalyze,
        sentiments,
        wordCloudData,
        inputType: type
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during analysis');
    } finally {
      setLoading(false);
    }
  }, []);

  const generateWordCloudData = (sentiments: SentimentResult) => {
    const allWords: Array<{ text: string; weight: number; sentiment: 'positive' | 'negative' | 'neutral' }> = [];
    
    // Process each sentiment category
    const processWords = (words: Array<{ word: string; score: number }>, sentiment: 'positive' | 'negative' | 'neutral') => {
      return words.slice(0, 15).map(item => ({
        text: item.word,
        weight: Math.abs(item.score) * 10 + 10,
        sentiment
      }));
    };

    allWords.push(...processWords(sentiments.positive, 'positive'));
    allWords.push(...processWords(sentiments.negative, 'negative'));
    allWords.push(...processWords(sentiments.neutral, 'neutral'));

    return allWords.sort((a, b) => b.weight - a.weight).slice(0, 50);
  };

  const reset = () => {
    setAnalysisData(null);
    setError('');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
        {!analysisData ? (
          <InputForm 
            onAnalyze={handleAnalysis} 
            loading={loading} 
            error={error}
          />
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Analysis Results</h2>
              <button
                onClick={reset}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                New Analysis
              </button>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <SentimentResults data={analysisData} />
              </div>
              <div>
                <WordCloudViz words={analysisData.wordCloudData} />
              </div>
            </div>
            
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-3">Original Content</h3>
              <div className="max-h-40 overflow-y-auto">
                <p className="text-slate-300 text-sm leading-relaxed">
                  {analysisData.originalText.length > 500 
                    ? `${analysisData.originalText.substring(0, 500)}...` 
                    : analysisData.originalText
                  }
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SentimentAnalyzer;