import React, { useState, useEffect } from 'react';
import { BarChart3 } from 'lucide-react';
import SentimentAnalyzer from './components/SentimentAnalyzer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <BarChart3 className="h-12 w-12 text-purple-400 mr-3" />
            <h1 className="text-4xl font-bold text-white">Sentiment Lens</h1>
          </div>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Analyze sentiments from text with AI-powered insights and beautiful word cloud visualizations
          </p>
        </header>
        
        <SentimentAnalyzer />
      </div>
    </div>
  );
}

export default App;