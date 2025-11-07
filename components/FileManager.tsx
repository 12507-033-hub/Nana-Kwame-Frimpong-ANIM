import React, { useState, useMemo, useEffect } from 'react';
import { FileNode, SystemLogEntry } from '../types';
import { summarizeFileContent } from '../services/geminiService';

const FolderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
);

const FileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

export const mockFileSystem: FileNode = {
  name: 'root', type: 'folder', path: '/', children: [
    { name: 'src', type: 'folder', path: '/src', children: [
        { name: 'components', type: 'folder', path: '/src/components', children: [
            { name: 'Button.tsx', type: 'file', path: '/src/components/Button.tsx', content: 'export const Button = () => <button>Click me</button>;' },
            { name: 'Input.tsx', type: 'file', path: '/src/components/Input.tsx', content: 'export const Input = () => <input type="text" />;' },
        ]},
        { name: 'App.tsx', type: 'file', path: '/src/App.tsx', content: 'import React from "react";\nconst App = () => <div>Hello World</div>;\nexport default App;' },
        { name: 'index.tsx', type: 'file', path: '/src/index.tsx', content: 'import React from "react";\nimport ReactDOM from "react-dom";\nimport App from "./App";\nReactDOM.render(<App />, document.getElementById("root"));' },
    ]},
    { name: 'public', type: 'folder', path: '/public', children: [
        { name: 'index.html', type: 'file', path: '/public/index.html', content: '<!DOCTYPE html><html><body><div id="root"></div></body></html>' },
    ]},
    { name: 'package.json', type: 'file', path: '/package.json', content: '{ "name": "devcore-app", "version": "1.0.0" }' },
    { name: 'README.md', type: 'file', path: '/README.md', content: '# DevCore AI Assistant\nThis is the main readme file for the project.' },
  ],
};

interface FileManagerProps {
  addLogEntry: (message: string, type: SystemLogEntry['type']) => void;
}

const AIInspectorPanel: React.FC<{ file: FileNode; onClose: () => void }> = ({ file, onClose }) => {
    const [summary, setSummary] = useState('Analyzing file...');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getSummary = async () => {
            setIsLoading(true);
            try {
                const result = await summarizeFileContent(file.name, file.content || 'No content available.');
                setSummary(result);
            } catch (error) {
                setSummary('Could not analyze this file.');
            } finally {
                setIsLoading(false);
            }
        };
        getSummary();
    }, [file]);

    return (
        <div className="w-1/3 bg-primary border-l border-border-color p-4 flex flex-col animate-fade-in">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">AI Inspector</h3>
                <button onClick={onClose} className="text-text-secondary hover:text-white">&times;</button>
            </div>
            <div className="bg-secondary p-3 rounded-md mb-4">
                <p className="font-mono text-accent break-all">{file.name}</p>
                <p className="text-xs text-text-secondary">{file.path}</p>
            </div>
            <div>
                <h4 className="font-semibold text-text-secondary mb-2">AI Summary:</h4>
                <p className="text-text-primary text-sm">{isLoading ? 'Thinking...' : summary}</p>
            </div>
        </div>
    );
};

const FileManager: React.FC<FileManagerProps> = ({ addLogEntry }) => {
    const [currentPath, setCurrentPath] = useState<string>('/');
    const [history, setHistory] = useState<string[]>(['/']);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);

    const findNodeByPath = (path: string, root: FileNode = mockFileSystem): FileNode | undefined => {
        if (root.path === path) return root;
        if (root.children) {
            for (const child of root.children) {
                const found = findNodeByPath(path, child);
                if (found) return found;
            }
        }
        return undefined;
    };
    
    const currentNode = findNodeByPath(currentPath) || mockFileSystem;

    const handleNodeClick = (node: FileNode) => {
        if (node.type === 'folder') {
            setCurrentPath(node.path);
            setHistory(prev => [...prev, node.path]);
            setSearchQuery('');
            setSelectedFile(null);
        } else {
            addLogEntry(`Inspecting file: ${node.name}`, 'info');
            setSelectedFile(node);
        }
    }

    const goBack = () => {
        if (history.length > 1) {
            const newHistory = [...history];
            newHistory.pop();
            const newPath = newHistory[newHistory.length - 1];
            setCurrentPath(newPath);
            setHistory(newHistory);
            setSearchQuery('');
            setSelectedFile(null);
        }
    };

    const filteredChildren = useMemo(() => {
        if (!searchQuery.trim()) return currentNode.children?.sort((a,b) => a.type.localeCompare(b.type));
        return currentNode.children?.filter(node =>
            node.name.toLowerCase().includes(searchQuery.toLowerCase())
        ).sort((a,b) => a.type.localeCompare(b.type));
    }, [currentNode.children, searchQuery]);

  return (
    <div className="animate-fade-in h-full flex flex-col">
      <h2 className="text-4xl font-bold text-white mb-6 flex-shrink-0">File Manager</h2>
      <div className="flex-1 flex gap-4 overflow-hidden">
        <div className="flex-1 flex flex-col">
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search current directory..." className="w-full bg-secondary border border-border-color rounded-lg p-3 mb-4 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition duration-200"/>
            <div className="bg-primary border border-border-color rounded-lg p-4 flex-1 flex flex-col">
                <div className="flex items-center border-b border-border-color pb-2 mb-2 flex-shrink-0">
                    <button onClick={goBack} disabled={history.length <= 1} className="mr-4 p-1 rounded-full bg-secondary hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <p className="text-text-secondary tracking-wide font-mono">{currentPath}</p>
                </div>
                <div className="flex-1 overflow-y-auto pr-2">
                    {filteredChildren?.map(node => (
                        <div key={node.path} onClick={() => handleNodeClick(node)} className={`flex items-center p-2 rounded-md cursor-pointer hover:bg-secondary ${selectedFile?.path === node.path ? 'bg-accent/20' : ''}`}>
                            {node.type === 'folder' ? <FolderIcon /> : <FileIcon />}
                            <span className="text-text-primary">{node.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        {selectedFile && <AIInspectorPanel file={selectedFile} onClose={() => setSelectedFile(null)} />}
      </div>
    </div>
  );
};

export default FileManager;