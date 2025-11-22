import React, { useRef, useEffect } from 'react';

interface EditorProps {
  code: string;
  onChange: (code: string) => void;
  language: string;
}

const Editor: React.FC<EditorProps> = ({ code, onChange }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      onChange(newValue);
      
      // Needs timeout to set selection after render
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <div className="relative flex h-full font-mono text-sm bg-editor-bg overflow-hidden group">
      {/* Line Numbers */}
      <div 
        ref={lineNumbersRef}
        className="bg-editor-bg border-r border-editor-line text-gray-500 py-4 px-2 text-right select-none overflow-hidden min-w-[3rem]"
      >
        {lineNumbers.map((num) => (
          <div key={num} className="h-[24px] leading-[24px] text-xs opacity-50">
            {num}
          </div>
        ))}
      </div>

      {/* Editor Area */}
      <textarea
        ref={textareaRef}
        value={code}
        onChange={(e) => onChange(e.target.value)}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        className="flex-1 bg-transparent text-editor-fg p-4 outline-none resize-none leading-[24px] whitespace-pre tab-[2] overflow-auto z-10 selection:bg-brand-500/30"
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
      />
    </div>
  );
};

export default Editor;
