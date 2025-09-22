import React, { useState } from 'react';
import { Send, Loader2, AlertCircle } from 'lucide-react';

interface InputFormProps {
  onAnalyze: (input: string, type: 'text') => Promise<void>;
  loading: boolean;
  error: string;
}

const InputForm: React.FC<InputFormProps> = ({ onAnalyze, loading, error }) => {
  const [input, setInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    await onAnalyze(input.trim(), 'text');
  };

  const canSubmit = input.trim();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      <div className="space-y-4">
        <label className="block text-white font-medium">
          Enter text to analyze:
        </label>
        
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your text here for sentiment analysis..."
          rows={8}
          className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none resize-none"
        />
      </div>

      {error && (
        <div className="flex items-center p-4 bg-red-900/50 border border-red-500/50 rounded-xl">
          <AlertCircle className="h-5 w-5 text-red-400 mr-3 flex-shrink-0" />
          <p className="text-red-200 text-sm">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={!canSubmit || loading}
        className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Send className="h-5 w-5 mr-2" />
            Analyze Sentiment
          </>
        )}
      </button>
    </form>
  );
};

export default InputForm;