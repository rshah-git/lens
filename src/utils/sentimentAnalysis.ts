import Sentiment from 'sentiment';

export interface SentimentResult {
  positive: Array<{ word: string; score: number }>;
  negative: Array<{ word: string; score: number }>;
  neutral: Array<{ word: string; score: number }>;
  overall: {
    score: number;
    comparative: number;
    calculation: Array<{ [key: string]: number }>;
    tokens: string[];
    words: string[];
    positive: string[];
    negative: string[];
  };
}

const sentiment = new Sentiment();

// Custom words to enhance sentiment analysis
const customWords = {
  'amazing': 4,
  'awesome': 4,
  'fantastic': 4,
  'excellent': 4,
  'brilliant': 4,
  'outstanding': 4,
  'superb': 4,
  'wonderful': 3,
  'great': 3,
  'good': 2,
  'nice': 2,
  'okay': 1,
  'fine': 1,
  'bad': -2,
  'terrible': -4,
  'awful': -4,
  'horrible': -4,
  'disgusting': -4,
  'hate': -3,
  'dislike': -2,
  'annoying': -2,
  'frustrated': -2,
  'disappointed': -2,
  'angry': -3,
  'furious': -4,
  'love': 4,
  'adore': 4,
  'enjoy': 3,
  'like': 2,
  'appreciate': 2,
  'satisfied': 2,
  'happy': 3,
  'excited': 3,
  'thrilled': 4,
  'delighted': 3,
  'pleased': 2
};

// Register custom words
sentiment.registerLanguage('en', { labels: customWords });

export function analyzeSentiment(text: string): SentimentResult {
  const result = sentiment.analyze(text);
  
  // Clean and normalize the text
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2);

  const positiveWords: Array<{ word: string; score: number }> = [];
  const negativeWords: Array<{ word: string; score: number }> = [];
  const neutralWords: Array<{ word: string; score: number }> = [];

  // Analyze each word
  words.forEach(word => {
    const wordSentiment = sentiment.analyze(word);
    const score = wordSentiment.score;
    
    if (score > 0) {
      positiveWords.push({ word, score });
    } else if (score < 0) {
      negativeWords.push({ word, score });
    } else {
      // Check if it's a meaningful neutral word (not just common words)
      const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those'];
      if (!commonWords.includes(word) && word.length > 3) {
        neutralWords.push({ word, score: 0 });
      }
    }
  });

  // Sort by score magnitude
  positiveWords.sort((a, b) => b.score - a.score);
  negativeWords.sort((a, b) => a.score - b.score);
  
  // Remove duplicates and limit results
  const uniquePositive = removeDuplicates(positiveWords).slice(0, 20);
  const uniqueNegative = removeDuplicates(negativeWords).slice(0, 20);
  const uniqueNeutral = removeDuplicates(neutralWords).slice(0, 20);

  return {
    positive: uniquePositive,
    negative: uniqueNegative,
    neutral: uniqueNeutral,
    overall: result
  };
}

function removeDuplicates(words: Array<{ word: string; score: number }>): Array<{ word: string; score: number }> {
  const seen = new Set();
  return words.filter(item => {
    if (seen.has(item.word)) {
      return false;
    }
    seen.add(item.word);
    return true;
  });
}