import React, { useState } from 'react';
import { generateCode, analyzeCode } from '../services/geminiService';
import { SystemLogEntry } from '../types';
import { CodeIcon } from './icons/CodeIcon';

type Mode = 'generate' | 'refactor' | 'optimize';

const CodeGenerator: React.FC<{ addLogEntry: (message: string, type: SystemLogEntry['type']) => void }> = ({ addLogEntry }) => {
  const [mode, setMode] = useState<Mode>('generate');
  const [input, setInput] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim() || isLoading) return;
    setIsLoading(true);
    setCode('');
    addLogEntry(`AI code generation started for: "${input}"`, 'info');

    try {
      const stream = generateCode(input);
      for await (const chunk of stream) {
        setCode(prev => prev + chunk);
      }
      addLogEntry(`AI code generation finished.`, 'success');
    } catch (error) {
      console.error('Code generation failed:', error);
      addLogEntry('Code generation failed.', 'error');
      setCode('// An error occurred during generation.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyze = async (analysisType: 'refactor' | 'optimize') => {
    if (!code.trim() || isLoading) return;
    setIsLoading(true);
    const originalCode = code;
    setCode('');
    addLogEntry(`AI code ${analysisType} started.`, 'info');

    try {
      const stream = analyzeCode(originalCode, analysisType);
      for await (const chunk of stream) {
        setCode(prev => prev + chunk);
      }
      addLogEntry(`AI code ${analysisType} finished.`, 'success');
    } catch (error) {
      console.error(`Code ${analysisType} failed:`, error);
      addLogEntry(`Code ${analysisType} failed.`, 'error');
      setCode(`// An error occurred during ${analysisType}.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'generate') {
      handleGenerate();
    } else {
      handleAnalyze(mode);
    }
  };

  return (
    <div className="animate-fade-in h-full flex flex-col">
      <h2 className="text-4xl font-bold text-white mb-6">Code Assistant</h2>
      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        {/* Controls Panel */}
        <div className="lg:w-1/3 flex flex-col gap-4">
          <div className="bg-primary border border-border-color rounded-lg p-4">
            <h3 className="font-bold text-white mb-3 text-lg">Mode</h3>
            <div className="flex gap-2">
              <button onClick={() => setMode('generate')} className={`flex-1 py-2 rounded-md font-semibold transition-colors ${mode === 'generate' ? 'bg-accent text-white' : 'bg-secondary text-text-secondary hover:bg-accent/20'}`}>Generate</button>
              <button onClick={() => setMode('refactor')} className={`flex-1 py-2 rounded-md font-semibold transition-colors ${mode === 'refactor' ? 'bg-accent text-white' : 'bg-secondary text-text-secondary hover:bg-accent/20'}`}>Refactor</button>
              <button onClick={() => setMode('optimize')} className={`flex-1 py-2 rounded-md font-semibold transition-colors ${mode === 'optimize' ? 'bg-accent text-white' : 'bg-secondary text-text-secondary hover:bg-accent/20'}`}>Optimize</button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-primary border border-border-color rounded-lg p-4 flex-1 flex flex-col">
            <div className="flex-1">
                {mode === 'generate' ? (
                  <>
                    <label htmlFor="prompt" className="block font-bold text-white mb-2 text-lg">Prompt</label>
                    <textarea
                      id="prompt"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="e.g., A React component for a login form with validation"
                      rows={5}
                      className="w-full bg-secondary border border-border-color rounded-lg p-3 text-text-primary focus:ring-2 focus:ring-accent outline-none"
                    />
                  </>
                ) : (
                  <div className="text-text-primary">
                    <h3 className="font-bold text-white mb-2 text-lg">Instructions</h3>
                    <p>Enter the code you want to <span className="text-accent font-semibold">{mode}</span> in the editor on the right, then click the button below.</p>
                  </div>
                )}
            </div>
            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-2 mt-4"
              >
              {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
              ) : (
                <>
                  <CodeIcon />
                  {mode === 'generate' ? 'Generate Code' : `Perform ${mode.charAt(0).toUpperCase() + mode.slice(1)}`}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Code Editor/Display */}
        <div className="flex-1 flex flex-col bg-primary border border-border-color rounded-lg overflow-hidden">
          <div className="flex-shrink-0 bg-secondary px-4 py-2 border-b border-border-color">
            <h3 className="font-mono text-sm text-text-secondary">{isLoading ? 'AI is writing...' : 'output.js'}</h3>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            readOnly={isLoading && mode !== 'generate'}
            placeholder={mode === 'generate' ? 'Generated code will appear here...' : 'Paste your code here...'}
            className="flex-1 w-full bg