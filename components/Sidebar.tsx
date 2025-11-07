import React from 'react';
import { View } from '../types';
import { DashboardIcon } from './icons/DashboardIcon';
import { AppsIcon } from './icons/AppsIcon';
import { CodeIcon } from './icons/CodeIcon';
import { FilesIcon } from './icons/FilesIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { ShieldIcon } from './icons/ShieldIcon';
import { TrophyIcon } from './icons/TrophyIcon';
import { InfoIcon } from './icons/InfoIcon';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  userLevel: number;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, userLevel }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'apps', label: 'App Manager', icon: <AppsIcon /> },
    { id: 'code', label: 'Code Assistant', icon: <CodeIcon /> },
    { id: 'files', label: 'File Manager', icon: <FilesIcon /> },
    { id: 'schedule', label: 'Scheduler', icon: <CalendarIcon /> },
    { id: 'security', label: 'Device Security', icon: <ShieldIcon /> },
  ];

  return (
    <aside className="w-16 sm:w-64 bg-primary flex flex-col transition-all duration-300 border-r border-border-color">
      <div className="flex items-center justify-center sm:justify-start sm:pl-6 h-20 border-b border-border-color">
        <div className="p-2 rounded-lg bg-gradient-to-tr from-accent to-violet">
          <CodeIcon />
        </div>
        <h1 className="hidden sm:block ml-3 text-2xl font-bold text-white tracking-wider">DevCore</h1>
      </div>
      <nav className="flex-1 px-2 sm:px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id as View)}
            className={`flex items-center p-3 sm:p-2 rounded-lg w-full transition-all duration-200 group ${
              currentView === item.id
                ? 'bg-secondary text-white'
                : 'text-text-secondary hover:bg-secondary hover:text-white'
            }`}
          >
            {item.icon}
            <span className="hidden sm:inline sm:ml-4 font-medium tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="px-2 sm:px-4 py-4 border-t border-border-color">
        <button
          onClick={() => setCurrentView('about')}
          className={`flex items-center p-3 sm:p-2 rounded-lg w-full mb-2 transition-all duration-200 group ${
            currentView === 'about'
              ? 'bg-secondary text-white'
              : 'text-text-secondary hover:bg-secondary hover:text-white'
          }`}
        >
          <InfoIcon />
          <span className="hidden sm:inline sm:ml-4 font-medium tracking-wide">About</span>
        </button>
         <div className="flex items-center justify-center sm:justify-start p-3 sm:p-2 rounded-lg bg-secondary">
            <TrophyIcon className="text-yellow-400"/>
            <div className="hidden sm:block ml-4">
              <span className="text-xs text-text-secondary">Level</span>
              <p className="font-bold text-lg text-white">{userLevel}</p>
            </div>
         </div>
      </div>
    </aside>
  );
};

export default Sidebar;