import React from 'react';

export type View = 'dashboard' | 'apps' | 'code' | 'files' | 'schedule' | 'security' | 'about';

export interface SystemLogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
}

export interface AppInfo {
  id: number;
  name: string;
  description: string;
  status: 'Active' | 'In Development' | 'Inactive';
  techStack: string[];
}

export interface FileNode {
  name: string;
  type: 'folder' | 'file';
  path: string;
  children?: FileNode[];
  content?: string;
}

export interface ScanResult {
    id: string;
    scanDate: string;
    threatsFound: number;
    details: string[];
}

export interface SearchResult {
    name: string;
    pathOrInfo: string;
    type: 'App' | 'File' | 'Task' | 'Code Snippet';
    icon: React.ReactNode;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

export type Theme = 'cybercore' | 'quantum';

export interface Task {
    id: string;
    title: string;
    completed: boolean;
    subtasks: string[];
}
