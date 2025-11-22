import React, { useState } from 'react';
import { Bot, Sparkles, Bug, Zap, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AIAssistantProps {
  onAnalyze: (type: 'explain' | 'fix' | 'optimize') => Promise<void>;
  isLoading: boolean;
  response: string | null;
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onAnalyze, isLoading, response, onClose }) => {
  return (
    <div className="h-full flex flex-col bg-gray-900 border-l border-gray-700">
      <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800">
        <div className="flex items-center gap-2 text-brand-500">
          <Bot size={20} />
          <h2 className="font-bold">AI Assistant</h2>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-6">
        {!response && !isLoading && (
          <div className="text-center mt-10 space-y-4">
            <div className="inline-block p-4 bg-gray-800 rounded-full mb-2">
              <Sparkles className="text-yellow-400" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-white">How can I help you?</h3>
            <p className="text-gray-400 text-sm max-w-[250px] mx-auto">
              Select an option below to analyze your current code using Gemini AI.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center h-40 space-y-4 animate-pulse">
            <div className="h-2 w-3/4 bg-gray-700 rounded"></div>
            <div className="h-2 w-1/2 bg-gray-700 rounded"></div>
            <div className="h-2 w-5/6 bg-gray-700 rounded"></div>
            <span className="text-xs text-brand-500">Consulting neural networks...</span>
          </div>
        )}

        {response && !isLoading && (
          <div className="prose prose-invert prose-sm max-w-none">
             {/* Using a simple div instead of full markdown parser to keep it simple, but basic formatting works better with whitespace-pre-wrap */}
             <div className="whitespace-pre-wrap font-sans text-gray-200 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <ReactMarkdown>{response}</ReactMarkdown>
             </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-700 bg-gray-800">
        <div className="grid grid-cols-3 gap-2">
          <button
            disabled={isLoading}
            onClick={() => onAnalyze('explain')}
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-xs font-medium text-gray-200 disabled:opacity-50"
          >
            <Bot size={16} className="text-blue-400" />
            Explain
          </button>
          <button
            disabled={isLoading}
            onClick={() => onAnalyze('fix')}
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-xs font-medium text-gray-200 disabled:opacity-50"
          >
            <Bug size={16} className="text-red-400" />
            Debug
          </button>
          <button
            disabled={isLoading}
            onClick={() => onAnalyze('optimize')}
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-xs font-medium text-gray-200 disabled:opacity-50"
          >
            <Zap size={16} className="text-yellow-400" />
            Optimize
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
