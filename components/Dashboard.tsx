import React from 'react';
import { SystemLogEntry } from '../types';
import { TrophyIcon } from './icons/TrophyIcon';
import { ShieldIcon } from './icons/ShieldIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface DashboardProps {
  userLevel: number;
  systemLogs: SystemLogEntry[];
}

const StatCard: React.FC<{ icon: React.ReactNode; title: string; value: string | number; color: string }> = ({ icon, title, value, color }) => (
  <div className="bg-primary border border-border-color rounded-lg p-6 flex items-center shadow-lg">
    <div className={`p-3 rounded-lg mr-4 ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-text-secondary font-semibold">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

const getLogIcon = (type: SystemLogEntry['type']) => {
    switch (type) {
        case 'info': return 'text-blue-400';
        case 'success': return 'text-teal';
        case 'warning': return 'text-yellow-400';
        case 'error': return 'text-red-400';
    }
}

const Dashboard: React.FC<DashboardProps> = ({ userLevel, systemLogs }) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-4xl font-bold text-white mb-6">Dashboard</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard icon={<TrophyIcon />} title="User Level" value={userLevel} color="bg-yellow-500/20" />
        <StatCard icon={<CheckCircleIcon />} title="Tasks Completed" value="12" color="bg-teal/20" />
        <StatCard icon={<ShieldIcon />} title="Security Status" value="Secure" color="bg-accent/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Objectives */}
        <div className="lg:col-span-2 bg-primary border border-border-color rounded-lg p-6 shadow-lg">
          <h3 className="text-xl font-bold text-white mb-4">Daily Objectives</h3>
          <ul className="space-y-3">
            <li className="flex items-center text-text-primary">
              <CheckCircleIcon className="w-5 h-5 mr-3 text-accent"/>
              <span>Run a security scan.</span>
            </li>
            <li className="flex items-center text-text-primary">
              <CheckCircleIcon className="w-5 h-5 mr-3 text-accent"/>
              <span>Generate one new code snippet.</span>
            </li>
             <li className="flex items-center text-text-primary opacity-50">
              <CheckCircleIcon className="w-5 h-5 mr-3 text-text-secondary"/>
              <span>Break down a new task with AI.</span>
            </li>
          </ul>
        </div>
        
        {/* System Logs */}
        <div className="lg:col-span-3 bg-primary border border-border-color rounded-lg p-6 shadow-lg h-96 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-4">System Event Log</h3>
          <div className="flex-1 overflow-y-auto pr-2">
            {systemLogs.length > 0 ? (
                <ul className="space-y-2">
                {systemLogs.map((log, index) => (
                    <li key={index} className="flex items-start text-sm p-2 rounded-md bg-secondary/50">
                    <span className={`font-mono text-xs mr-3 ${getLogIcon(log.type)}`}>{log.timestamp}</span>
                    <span className="text-text-primary flex-1">{log.message}</span>
                    <span className={`font-semibold uppercase text-xs tracking-wider ${getLogIcon(log.type)}`}>{log.type}</span>
                    </li>
                ))}
                </ul>
            ) : (
                <div className="flex items-center justify-center h-full">
                    <p className="text-text-secondary">No system events recorded yet.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
