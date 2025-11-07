import React from 'react';
import { Theme } from '../types';
import { CodeIcon } from './icons/CodeIcon';

interface ThemeSelectorProps {
  onThemeSelect: (theme: Theme) => void;
}

const ThemeCard: React.FC<{
    title: string,
    description: string,
    theme: Theme,
    onSelect: (theme: Theme) => void,
    colors: { bg: string, text: string, accent: string }
}> = ({ title, description, theme, onSelect, colors }) => (
    <div 
        className={`w-full md:w-1/2 p-8 border-2 rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl`}
        style={{ borderColor: colors.accent, backgroundColor: colors.bg }}
        onClick={() => onSelect(theme)}
    >
        <h3 className={`text-3xl font-bold mb-3 font-display`} style={{ color: colors.text }}>{title}</h3>
        <p className="text-lg" style={{ color: colors.text }}>{description}</p>
    </div>
);

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ onThemeSelect }) => {
  return (
    <div className="w-full h-screen bg-background flex flex-col justify-center items-center p-8 animate-fade-in theme-quantum">
        <div className="flex items-center mb-4">
            <div className="p-3 rounded-lg bg-gradient-to-tr from-accent to-violet mr-4">
              <CodeIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white tracking-wider font-display">Welcome to DevCore</h1>
        </div>
        <p className="text-xl text-text-secondary mb-12">Please select an experience tailored for you.</p>

        <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
            <ThemeCard 
                title="Youth & Teens"
                description="A vibrant, gamified interface with a futuristic feel. Perfect for learning and having fun."
                theme="cybercore"
                onSelect={onThemeSelect}
                colors={{ bg: '#1a1a2e', text: '#ffffff', accent: '#e94560' }}
            />
            <ThemeCard 
                title="Adults & Professionals"
                description="A sophisticated, clean interface designed for maximum productivity and focus."
                theme="quantum"
                onSelect={onThemeSelect}
                colors={{ bg: '#1f2937', text: '#f9fafb', accent: '#6366f1' }}
            />
        </div>
    </div>
  );
};

export default ThemeSelector;