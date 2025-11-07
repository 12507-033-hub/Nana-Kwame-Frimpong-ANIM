import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AppManager from './components/AppManager';
import CodeGenerator from './components/CodeGenerator';
import FileManager from './components/FileManager';
import Scheduler from './components/Scheduler';
import DeviceSecurity from './components/DeviceSecurity';
import About from './components/About';
import AiAssistant from './components/AiAssistant';
import AiAssistantButton from './components/AiAssistantButton';
import ThemeSelector from './components/ThemeSelector';
import { View, SystemLogEntry, ChatMessage, Theme } from './types';
import { getAssistantResponse } from './services/geminiService';
import { GenerateContentParameters } from '@google/genai';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [userLevel] = useState(5); // Mock user level
  const [systemLogs, setSystemLogs] = useState<SystemLogEntry[]>([]);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello! I am Core, your AI assistant. How can I help you understand DevCore today?' }
  ]);
  const [isAssistantLoading, setIsAssistantLoading] = useState(false);

  useEffect(() => {
    if (theme) {
      document.documentElement.className = `theme-${theme}`;
      addLogEntry(`Theme set to ${theme}.`, 'info');
    }
  }, [theme]);

  const addLogEntry = (message: string, type: SystemLogEntry['type']) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setSystemLogs(prevLogs => [{ timestamp, message, type }, ...prevLogs].slice(0, 100));
  };

  const handleSendMessage = async (message: string) => {
    const userMessage: ChatMessage = { role: 'user', text: message };
    const newMessages = [...chatMessages, userMessage];
    setChatMessages(newMessages);
    setIsAssistantLoading(true);

    try {
      const history: GenerateContentParameters['contents'] = newMessages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));
      
      const responseText = await getAssistantResponse(history);
      const modelMessage: ChatMessage = { role: 'model', text: responseText };
      setChatMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("AI assistant error:", error);
      const errorMessage: ChatMessage = { role: 'model', text: "Sorry, I encountered an error. Please try again." };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsAssistantLoading(false);
    }
  };


  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard userLevel={userLevel} systemLogs={systemLogs} />;
      case 'apps': return <AppManager addLogEntry={addLogEntry} />;
      case 'code': return <CodeGenerator addLogEntry={addLogEntry} />;
      case 'files': return <FileManager addLogEntry={addLogEntry} />;
      case 'schedule': return <Scheduler addLogEntry={addLogEntry} />;
      case 'security': return <DeviceSecurity onScanComplete={(threats) => addLogEntry(`Security scan completed. ${threats} threats found.`, threats > 0 ? 'warning' : 'success')} />;
      case 'about': return <About />;
      default: return <Dashboard userLevel={userLevel} systemLogs={systemLogs} />;
    }
  };

  if (!theme) {
    return <ThemeSelector onThemeSelect={setTheme} />;
  }

  return (
    <div className="flex h-screen bg-background text-text-primary">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} userLevel={userLevel} />
      <main className="flex-1 p-6 sm:p-8 lg:p-12 overflow-y-auto">
        {renderView()}
      </main>
      <AiAssistantButton onClick={() => setIsAssistantOpen(true)} />
      <AiAssistant 
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        messages={chatMessages}
        onSendMessage={handleSendMessage}
        isLoading={isAssistantLoading}
      />
    </div>
  );
};

export default App;
