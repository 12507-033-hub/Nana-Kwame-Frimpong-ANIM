import React, { useState } from 'react';
import { AppInfo, SystemLogEntry } from '../types';
import { CloseIcon } from './icons/CloseIcon';

export const mockApps: AppInfo[] = [
  { id: 1, name: 'Project Phoenix', description: 'Next-gen e-commerce platform.', status: 'Active', techStack: ['React', 'Node.js', 'PostgreSQL'] },
  { id: 2, name: 'QuantumLeap AI', description: 'Machine learning model for data analysis.', status: 'In Development', techStack: ['Python', 'TensorFlow', 'Kubernetes'] },
  { id: 3, name: 'ConnectSphere', description: 'Social media app for professionals.', status: 'Inactive', techStack: ['Vue.js', 'Firebase', 'Go'] },
  { id: 4, name: 'SecureVault', description: 'End-to-end encrypted file storage.', status: 'Active', techStack: ['Rust', 'WebAssembly', 'S3'] },
];

const getStatusClasses = (status: AppInfo['status']) => {
  switch (status) {
    case 'Active': return 'bg-teal/20 text-teal border-teal/50';
    case 'In Development': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
    case 'Inactive': return 'bg-red-500/20 text-red-400 border-red-500/50';
  }
};

interface AppManagerProps {
  addLogEntry: (message: string, type: SystemLogEntry['type']) => void;
}

const AppAnalysisModal: React.FC<{ app: AppInfo; onClose: () => void }> = ({ app, onClose }) => {
  const analysis = {
    healthScore: Math.floor(Math.random() * 20) + 80,
    optimizations: [
      'Upgrade Node.js to latest LTS version.',
      'Implement code-splitting for React components.',
      'Optimize database queries for faster response times.'
    ],
    dependencies: 'No critical vulnerabilities found in dependencies.'
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex justify-center items-center p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-primary border border-border-color rounded-lg shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border-color">
          <h3 className="text-xl font-bold text-white">AI Analysis: {app.name}</h3>
          <button onClick={onClose} className="p-1 rounded-full text-text-secondary hover:bg-secondary hover:text-white transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="text-center">
            <p className="text-text-secondary text-sm">Project Health Score</p>
            <p className="text-5xl font-bold text-accent">{analysis.healthScore}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Optimization Suggestions:</h4>
            <ul className="list-disc list-inside text-text-primary space-y-1">
              {analysis.optimizations.map((opt, i) => <li key={i}>{opt}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Dependency Status:</h4>
            <p className="text-text-primary">{analysis.dependencies}</p>
          </div>
        </div>
      </div>
    </div>
  );
};


const AppCard: React.FC<{ app: AppInfo; onAnalyze: (app: AppInfo) => void }> = ({ app, onAnalyze }) => (
  <div className="bg-primary border border-border-color rounded-lg p-6 flex flex-col justify-between shadow-lg hover:border-accent hover:-translate-y-1 transition-all duration-300">
    <div>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-white">{app.name}</h3>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${getStatusClasses(app.status)}`}>
          {app.status}
        </span>
      </div>
      <p className="text-text-secondary mb-4">{app.description}</p>
    </div>
    <div className="mt-4">
      <p className="text-sm text-text-secondary mb-2 font-semibold">Tech Stack:</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {app.techStack.map(tech => (
          <span key={tech} className="bg-secondary text-text-primary text-xs px-2 py-1 rounded">
            {tech}
          </span>
        ))}
      </div>
      <button 
        onClick={() => onAnalyze(app)}
        className="w-full text-center bg-accent/20 border border-accent/50 text-accent font-semibold py-2 rounded-lg hover:bg-accent hover:text-white transition-colors duration-200">
        Analyze with AI
      </button>
    </div>
  </div>
);

const AppManager: React.FC<AppManagerProps> = ({ addLogEntry }) => {
  const [analyzingApp, setAnalyzingApp] = useState<AppInfo | null>(null);
  
  const handleAnalyze = (app: AppInfo) => {
    addLogEntry(`AI analysis initiated for ${app.name}.`, 'info');
    setAnalyzingApp(app);
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-4xl font-bold text-white mb-6">Application Manager</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockApps.map(app => (
          <AppCard key={app.id} app={app} onAnalyze={handleAnalyze} />
        ))}
      </div>
      {analyzingApp && <AppAnalysisModal app={analyzingApp} onClose={() => setAnalyzingApp(null)} />}
    </div>
  );
};

export default AppManager;