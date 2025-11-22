import React from 'react';
import { Terminal, Globe, AlertCircle, Loader2 } from 'lucide-react';
import { ExecutionResult } from '../types';

interface OutputPanelProps {
  isWeb: boolean;
  webContent: string;
  executionResult: ExecutionResult | null;
  isRunning: boolean;
}

const OutputPanel: React.FC<OutputPanelProps> = ({ isWeb, webContent, executionResult, isRunning }) => {
  if (isRunning) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-3 bg-[#1e1e1e]">
        <Loader2 className="animate-spin text-brand-500" size={32} />
        <p>Running code...</p>
      </div>
    );
  }

  if (isWeb) {
    return (
      <div className="h-full w-full bg-white relative">
        <div className="absolute top-2 right-2 bg-gray-900/80 text-white text-xs px-2 py-1 rounded backdrop-blur-sm pointer-events-none flex items-center gap-1">
          <Globe size={12} /> Web Preview
        </div>
        <iframe
          srcDoc={webContent}
          title="Web Preview"
          className="w-full h-full border-none"
          sandbox="allow-scripts"
        />
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#1e1e1e] flex flex-col font-mono text-sm">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-800 bg-[#252526]">
        <Terminal size={14} className="text-gray-400" />
        <span className="text-gray-300 font-medium text-xs uppercase tracking-wider">Console Output</span>
      </div>
      
      <div className="flex-1 p-4 overflow-auto">
        {!executionResult ? (
          <div className="text-gray-500 italic">Run your code to see output here...</div>
        ) : (
          <div className="space-y-4">
            {executionResult.output && (
              <pre className="text-green-400 whitespace-pre-wrap">{executionResult.output}</pre>
            )}
            
            {executionResult.stderr && (
              <div className="bg-red-900/20 border-l-2 border-red-500 p-3 rounded-r">
                <div className="flex items-center gap-2 text-red-400 mb-1">
                  <AlertCircle size={14} />
                  <span className="font-bold">Error</span>
                </div>
                <pre className="text-red-300 whitespace-pre-wrap">{executionResult.stderr}</pre>
              </div>
            )}
            
            {!executionResult.output && !executionResult.stderr && (
              <div className="text-gray-500 italic">Program finished with no output.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
