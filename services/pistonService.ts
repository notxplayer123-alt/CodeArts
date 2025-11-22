import { LanguageConfig, ExecutionResult } from '../types';

const PISTON_API_URL = 'https://emkc.org/api/v2/piston/execute';

export const executeCode = async (config: LanguageConfig, code: string): Promise<ExecutionResult> => {
  if (!config.pistonRuntime) {
    return {
      output: '',
      stderr: 'Runtime not configured for this language.',
      isError: true
    };
  }

  try {
    const response = await fetch(PISTON_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        language: config.pistonRuntime,
        version: config.version, // Piston usually resolves to latest compatible if not exact, but good to send
        files: [
          {
            content: code
          }
        ]
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Piston response structure
    // { run: { stdout: "...", stderr: "...", output: "...", code: 0, signal: null } }
    
    const { run } = data;
    
    return {
      output: run.stdout || '',
      stderr: run.stderr || '',
      isError: run.code !== 0 && run.code !== null
    };

  } catch (error: any) {
    return {
      output: '',
      stderr: error.message || 'Network Error or API unavailable',
      isError: true
    };
  }
};
