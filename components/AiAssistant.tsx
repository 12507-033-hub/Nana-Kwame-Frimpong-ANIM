import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { SendIcon } from './icons/SendIcon';
import { CodeIcon } from './icons/CodeIcon';

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ isOpen, onClose, messages, onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex justify-center items-center p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl h-[80vh] bg-primary border border-border-color rounded-lg shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border-color flex-shrink-0">
          <div className="flex items-center">
            <CodeIcon className="w-6 h-6 text-accent mr-3"/>
            <h3 className="text-xl font-bold text-white">AI Assistant - Core</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-text-secondary hover:bg-secondary hover:text-white transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-full bg-accent flex-shrink-0 flex items-center justify-center">
                    <CodeIcon className="w-5 h-5 text-white" />
                </div>
              )}
              <div className={`max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-accent text-white' : 'bg-secondary text-text-primary'}`}>
                <p className="text-base whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-accent flex-shrink-0 flex items-center justify-center animate-subtle-pulse">
                  <CodeIcon className="w-5 h-5 text-white" />
              </div>
              <div className="max-w-md p-3 rounded-lg bg-secondary text-text-primary">
                  <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-pulse"></span>
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-pulse [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-pulse [animation-delay:0.4s]"></span>
                  </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="p-4 border-t border-border-color flex-shrink-0">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about features..."
              disabled={isLoading}
              className="flex-1 bg-secondary border border-border-color rounded-lg p-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition duration-200 text-text-primary"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-12 h-12 bg-accent text-white rounded-lg flex items-center justify-center hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-300"
            >
              <SendIcon className="w-6 h-6" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AiAssistant;