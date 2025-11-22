import React, { useState, useEffect } from 'react';
import { Play, Sparkles, Layout, Github, Info, PanelRightOpen, PanelRightClose } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

import { SupportedLanguage, ExecutionResult, TabOption } from './types';
import { LANGUAGE_CONFIGS } from './constants';
import { executeCode } from './services/pistonService';
import { analyzeCode } from './services/geminiService';

import Editor from './components/Editor';
import OutputPanel from './components/OutputPanel';
import LanguageSelector from './components/LanguageSelector';
import AIAssistant from './components/AIAssistant';

function App() {
  const [currentLang, setCurrentLang] = useState<SupportedLanguage>(SupportedLanguage.HTML);
  const [code, setCode] = useState<string>(LANGUAGE_CONFIGS[SupportedLanguage.HTML].defaultCode);
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  
  // AI State
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  // Web Preview State (For HTML/CSS/JS)
  const [webPreviewContent, setWebPreviewContent] = useState('');

  const handleLanguageChange = (lang: SupportedLanguage) => {
    if (lang === currentLang) return;
    const shouldConfirm = code !== LANGUAGE_CONFIGS[currentLang].defaultCode;
    
    if (shouldConfirm && !window.confirm("Switching languages will reset your code. Continue?")) {
      return;
    }

    setCurrentLang(lang);
    setCode(LANGUAGE_CONFIGS[lang].defaultCode);
    setExecutionResult(null);
    setWebPreviewContent('');
    setAiResponse(null);
  };

  const handleRun = async () => {
    setIsRunning(true);
    setExecutionResult(null);

    const config = LANGUAGE_CONFIGS[currentLang];

    if (config.isWeb) {
      // For web, we just set the iframe content.
      // Small delay to simulate processing and show loading state which feels better
      setTimeout(() => {
        setWebPreviewContent(code);
        setIsRunning(false);
      }, 600);
      return;
    }

    // For other languages, use Piston
    const result = await executeCode(config, code);
    setExecutionResult(result);
    setIsRunning(false);
  };

  const handleAIAnalyze = async (type: 'explain' | 'fix' | 'optimize') => {
    if (!process.env.API_KEY) {
      alert("API Key not found. Please set process.env.API_KEY in your environment to use AI features.");
      return;
    }
    setAiLoading(true);
    setAiResponse(null); // Clear previous
    
    const result = await analyzeCode(code, LANGUAGE_CONFIGS[currentLang].name, type);
    setAiResponse(result);
    setAiLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <header className="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-6 shrink-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg">
               <Layout size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-tight">CodeArt-Online</h1>
              <p className="text-[10px] text-gray-400 font-mono">INSTANT RUNNER</p>
            </div>
          </div>
          
          <div className="h-6 w-px bg-gray-700 mx-2 hidden sm:block"></div>
          
          <LanguageSelector selectedLanguage={currentLang} onChange={handleLanguageChange} />
        </div>

        <div className="flex items-center gap-3">
           <button
            onClick={() => setIsAIPanelOpen(!isAIPanelOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
              isAIPanelOpen 
                ? 'bg-purple-900/30 border-purple-500/50 text-purple-300' 
                : 'bg-gray-800 border-gray-600 hover:bg-gray-700 text-gray-300'
            }`}
          >
            <Sparkles size={16} className={isAIPanelOpen ? "text-purple-400" : "text-gray-400"} />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white rounded-lg shadow-lg shadow-brand-500/20 text-sm font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isRunning ? (
              <span className="flex items-center gap-2">Running...</span>
            ) : (
              <>
                <Play size={16} fill="currentColor" />
                Run Code
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Editor (Left Side) */}
        <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isAIPanelOpen ? 'w-1/2' : 'w-full'}`}>
           <div className="flex-1 relative border-r border-gray-700">
             <Editor 
                code={code} 
                onChange={setCode} 
                language={LANGUAGE_CONFIGS[currentLang].name} 
             />
           </div>
        </div>

        {/* Resizable Divider (Visual Only for this demo) */}
        <div className="w-[1px] bg-gray-800 hover:bg-brand-500 cursor-col-resize transition-colors"></div>

        {/* Output Panel (Right Side, or Middle if AI open) */}
        <div className={`${isAIPanelOpen ? 'w-[30%]' : 'w-1/2'} flex flex-col bg-[#1e1e1e] border-l border-gray-700 transition-all duration-300`}>
          <OutputPanel 
            isWeb={LANGUAGE_CONFIGS[currentLang].isWeb}
            webContent={webPreviewContent}
            executionResult={executionResult}
            isRunning={isRunning}
          />
        </div>

        {/* AI Sidebar (Far Right) */}
        {isAIPanelOpen && (
          <div className="w-[350px] shrink-0 bg-gray-900 z-10 transition-all duration-300 border-l border-gray-700 shadow-xl">
             <AIAssistant 
                onAnalyze={handleAIAnalyze}
                isLoading={aiLoading}
                response={aiResponse}
                onClose={() => setIsAIPanelOpen(false)}
             />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="h-8 bg-gray-800 border-t border-gray-700 flex items-center justify-between px-4 text-xs text-gray-500 select-none">
        <div className="flex items-center gap-4">
           <span>Ready</span>
           <span>Ln {code.split('\n').length}, Col 1</span>
           <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-4">
           <span className="flex items-center gap-1 hover:text-gray-300 cursor-pointer">
             <Github size={12} />
             GitHub
           </span>
           <span className="flex items-center gap-1 hover:text-gray-300 cursor-pointer">
             <Info size={12} />
             About
           </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
