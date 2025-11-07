import React, { useState, useEffect, useRef } from 'react';
import { ShieldIcon } from './icons/ShieldIcon';
import { ScanResult } from '../types';

type ScanStatus = 'idle' | 'scanning' | 'complete';

interface DeviceSecurityProps {
  onScanComplete: (threatsFound: number) => void;
}

const DeviceSecurity: React.FC<DeviceSecurityProps> = ({ onScanComplete }) => {
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [scanMessage, setScanMessage] = useState('System is secure. Start a scan to check for threats.');
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([]);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) };
  }, []);
  
  const startScan = () => {
    if (scanStatus === 'scanning') return;
    
    setScanStatus('scanning');
    setProgress(0);
    setScanMessage('Initiating system scan...');
    
    intervalRef.current = window.setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 8;
        if (newProgress >= 100) {
          clearInterval(intervalRef.current!);
          setScanStatus('complete');
          
          const threats = Math.random() > 0.7 ? Math.floor(Math.random() * 3) + 1 : 0;
          const newResult: ScanResult = {
            id: `scan-${Date.now()}`,
            scanDate: new Date().toLocaleString(),
            threatsFound: threats,
            details: threats > 0 
                ? [`Quarantined trojan.js`, 'Patched vulnerability CVE-2024-1234'].slice(0, threats)
                : ['No threats found.'],
          };
          setScanHistory(prev => [newResult, ...prev]);
          setScanMessage(`Scan complete. ${threats} threats found.`);
          onScanComplete(threats);

          return 100;
        }
        
        if (newProgress > 75) setScanMessage('Checking vulnerabilities...');
        else if (newProgress > 40) setScanMessage('Analyzing processes...');

        return newProgress;
      });
    }, 250);
  };
  
  const latestResult = scanHistory[0];

  return (
    <div className="animate-fade-in">
      <h2 className="text-4xl font-bold text-white mb-6">Device Security</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-primary border border-border-color rounded-lg p-8 text-center shadow-xl">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <ShieldIcon className={`w-full h-full mx-auto ${latestResult?.threatsFound > 0 ? 'text-red-500' : 'text-accent'} transition-colors duration-300`} />
            {scanStatus === 'scanning' && 
              <div className="absolute top-0 left-0 w-full h-full rounded-full animate-spin-slow" style={{ animationDuration: '3s' }}>
                <div className="absolute top-1/2 left-0 w-1/2 h-1 bg-accent/50 rounded-full" style={{ transformOrigin: 'right center' }}></div>
              </div>
            }
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">Security Status</h3>
          <p className={`text-lg mb-8 min-h-[2.25rem] ${scanStatus === 'scanning' ? 'text-yellow-400' : 'text-text-primary'}`}>{scanMessage}</p>

          <div className="w-full bg-secondary rounded-full h-4 mb-8 overflow-hidden border border-border-color">
              <div className="bg-gradient-to-r from-violet to-accent h-4 rounded-full transition-all duration-300 ease-linear" style={{ width: `${progress}%` }}></div>
          </div>

          <button onClick={startScan} disabled={scanStatus === 'scanning'} className="bg-accent text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300 text-lg shadow-lg hover:shadow-glow-accent">
            {scanStatus === 'scanning' ? 'Scanning...' : 'Start System Scan'}
          </button>
          
          {scanStatus === 'complete' && latestResult && (
            <div className="mt-8 text-left bg-secondary p-4 rounded-lg animate-fade-in border border-border-color">
              <h4 className="font-bold text-white mb-2">Latest Scan Report:</h4>
              <ul className="list-disc list-inside text-sm">
                {latestResult.details.map((detail, i) => <li key={i} className={latestResult.threatsFound > 0 ? 'text-yellow-400' : 'text-teal'}>{detail}</li>)}
              </ul>
            </div>
          )}
        </div>
        
        <div className="bg-primary border border-border-color rounded-lg p-6 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-4">Scan History</h3>
          <div className="space-y-3 h-96 overflow-y-auto pr-2">
            {scanHistory.length > 0 ? scanHistory.map(res => (
              <div key={res.id} className="bg-secondary p-3 rounded-md text-sm border border-border-color">
                <p className="font-semibold text-text-primary">{res.scanDate}</p>
                <p className={res.threatsFound > 0 ? 'text-yellow-400' : 'text-teal'}>
                  {res.threatsFound} threats found
                </p>
              </div>
            )) : <p className="text-text-secondary text-center mt-8">No scans recorded.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceSecurity;