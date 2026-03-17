import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import { Terminal, Brain, Wrench, Activity, Info } from 'lucide-react';

interface LogConsoleProps {
  logs: LogEntry[];
}

const LogConsole: React.FC<LogConsoleProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getIcon = (type: LogEntry['type']) => {
    switch (type) {
      case 'thought': return <Brain size={14} className="text-purple-400" />;
      case 'tool': return <Wrench size={14} className="text-green-400" />;
      case 'action': return <Activity size={14} className="text-blue-400" />;
      default: return <Info size={14} className="text-slate-400" />;
    }
  };

  const getColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'thought': return 'text-purple-200 bg-purple-900/20 border-purple-900/30';
      case 'tool': return 'text-green-200 bg-green-900/20 border-green-900/30';
      case 'action': return 'text-blue-200 bg-blue-900/20 border-blue-900/30';
      default: return 'text-slate-300 bg-slate-800/50 border-slate-700';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2 text-slate-200">
          <Terminal size={16} />
          <span className="text-xs font-bold uppercase tracking-wider">System Kernel Logs</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs scrollbar-hide">
        {logs.length === 0 && (
            <div className="text-slate-600 italic text-center mt-10">System Idle. Waiting for trigger...</div>
        )}
        {logs.map((log) => (
          <div key={log.id} className={`flex flex-col gap-1 p-2 rounded border ${getColor(log.type)}`}>
            <div className="flex items-center justify-between opacity-70 mb-1">
                <div className="flex items-center gap-2">
                    {getIcon(log.type)}
                    <span className="font-bold uppercase text-[10px]">{log.source}</span>
                </div>
                <span className="text-[10px]">{log.timestamp}</span>
            </div>
            <div className="pl-6 leading-relaxed">
              {log.type === 'thought' && <span className="text-purple-400 font-bold mr-2">[THOUGHT]</span>}
              {log.message}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default LogConsole;
