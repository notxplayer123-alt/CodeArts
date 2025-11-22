import React from 'react';
import { ChevronDown, Code2 } from 'lucide-react';
import { SupportedLanguage } from '../types';
import { LANGUAGE_CONFIGS } from '../constants';

interface LanguageSelectorProps {
  selectedLanguage: SupportedLanguage;
  onChange: (lang: SupportedLanguage) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-editor-active rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium border border-gray-700"
      >
        <Code2 size={16} className="text-brand-500" />
        <span className="min-w-[80px] text-left">{LANGUAGE_CONFIGS[selectedLanguage].name}</span>
        <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden max-h-96 overflow-y-auto">
          {Object.values(LANGUAGE_CONFIGS).map((config) => (
            <button
              key={config.id}
              onClick={() => {
                onChange(config.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-700 transition-colors flex items-center justify-between ${
                selectedLanguage === config.id ? 'bg-gray-700 text-brand-500' : 'text-gray-300'
              }`}
            >
              {config.name}
              {selectedLanguage === config.id && <div className="w-2 h-2 rounded-full bg-brand-500"></div>}
            </button>
          ))}
        </div>
      )}
      
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
};

export default LanguageSelector;
