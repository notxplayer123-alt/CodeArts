export enum SupportedLanguage {
  HTML = 'html',
  PYTHON = 'python',
  JAVASCRIPT = 'javascript',
  TYPESCRIPT = 'typescript',
  JAVA = 'java',
  CPP = 'cpp',
  CSHARP = 'csharp',
  GO = 'go',
  RUST = 'rust',
  PHP = 'php'
}

export interface LanguageConfig {
  id: SupportedLanguage;
  name: string;
  version: string;
  pistonRuntime?: string; // ID used by Piston API
  defaultCode: string;
  isWeb: boolean; // True for HTML/CSS/JS combo handled by browser
}

export interface ExecutionResult {
  output: string;
  stderr?: string;
  isError: boolean;
}

export enum TabOption {
  EDITOR = 'editor',
  AI_CHAT = 'ai_chat'
}
