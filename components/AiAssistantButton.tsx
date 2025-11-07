import React from 'react';
import { ChatIcon } from './icons/ChatIcon';

interface AiAssistantButtonProps {
  onClick: () => void;
}

const AiAssistantButton: React.FC<AiAssistantButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-tr from-accent to-violet rounded-full flex items-center justify-center text-white shadow-lg shadow-accent/20 hover:scale-110 transition-transform duration-300 animate-subtle-pulse"
      aria-label="Open AI Assistant"
    >
      <ChatIcon className="w-8 h-8" />
    </button>
  );
};

export default AiAssistantButton;