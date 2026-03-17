
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NODES } from '../constants';
import { NodeId } from '../types';
import { 
  User, BrainCircuit, Users, FileText, Send, Bot, Image, Video, LayoutDashboard, Zap
} from 'lucide-react';

interface ArchitectureViewProps {
  activeNode: NodeId | null;
  targetNode: NodeId | null;
}

const iconMap: Record<string, React.FC<any>> = {
  User, BrainCircuit, Users, FileText, Send, Bot, Image, Video, LayoutDashboard, Zap
};

const ArchitectureView: React.FC<ArchitectureViewProps> = ({ activeNode, targetNode }) => {
  
  // Helper to get coordinates
  const getCoords = (id: NodeId) => {
    const node = NODES.find(n => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 50, y: 50 };
  };

  const getLineCoordinates = (sourceId: NodeId, targetId: NodeId) => {
    const start = getCoords(sourceId);
    const end = getCoords(targetId);
    return {
      x1: `${start.x}%`,
      y1: `${start.y}%`,
      x2: `${end.x}%`,
      y2: `${end.y}%`
    };
  };

  // Define static connections for the visual graph
  // Centralized Hub Architecture
  const connections: [NodeId, NodeId][] = [
    ['USER', 'AGENT'],
    ['AGENT', 'S1'],
    ['AGENT', 'S2'],
    ['AGENT', 'S3A'],
    ['AGENT', 'S3B'],
    ['AGENT', 'S4'],
    ['AGENT', 'S5'],
    ['S1', 'AGENT'],
    ['S2', 'AGENT'],
    ['S3A', 'USER'],
    ['S3B', 'USER'],
  ];
  
  // Helper for Status Text
  const getStatusText = (id: NodeId | null) => {
    if (!id) return 'System Idle';
    const node = NODES.find(n => n.id === id);
    if (!node) return 'Processing...';
    
    return `${node.label} Active`;
  };

  return (
    <div className="relative w-full h-full bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-lg font-sans">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <BrainCircuit size={14} className="text-blue-400" />
            365淘房
        </h3>
        <p className="text-[10px] text-slate-500 mt-0.5">Live Orchestration</p>
      </div>
      
      {/* Active Status Overlay */}
      <AnimatePresence>
      {activeNode && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-4 right-4 z-20 bg-slate-800/90 border border-slate-600 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-lg flex items-center gap-1.5"
          >
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-mono text-green-400">{getStatusText(activeNode)}</span>
          </motion.div>
      )}
      </AnimatePresence>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      {/* SVG Layer for Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Static Lines */}
        {connections.map(([start, end], idx) => {
          const coords = getLineCoordinates(start, end);
          return (
            <line
              key={`${start}-${end}-${idx}`}
              x1={coords.x1}
              y1={coords.y1}
              x2={coords.x2}
              y2={coords.y2}
              stroke="#334155"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          );
        })}

        {/* Animated Data Packet */}
        <AnimatePresence>
          {activeNode && targetNode && activeNode !== targetNode && (
            <motion.circle
              r="3"
              fill="#60a5fa"
              initial={{ 
                cx: getLineCoordinates(activeNode, targetNode).x1, 
                cy: getLineCoordinates(activeNode, targetNode).y1 
              }}
              animate={{ 
                cx: getLineCoordinates(activeNode, targetNode).x2, 
                cy: getLineCoordinates(activeNode, targetNode).y2 
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "linear" }}
            >
               <animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite" />
            </motion.circle>
          )}
        </AnimatePresence>
      </svg>

      {/* Nodes */}
      {NODES.map((node) => {
        const Icon = iconMap[node.icon] || Bot;
        const isActive = activeNode === node.id;
        const isTarget = targetNode === node.id;
        const isUser = node.id === 'USER';
        const isCore = node.type === 'core';

        return (
          <motion.div
            key={node.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all duration-500
              ${isCore ? 'w-24 h-24 z-30' : isUser ? 'w-20 h-20 z-20' : 'w-20 h-16 z-20'}
              ${isActive 
                ? 'bg-blue-600/20 border-blue-400 shadow-[0_0_20px_rgba(96,165,250,0.3)]' 
                : isTarget 
                  ? 'bg-green-600/20 border-green-400' 
                  : 'bg-slate-800/80 border-slate-700'
              }
            `}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            animate={{ scale: isActive ? 1.15 : 1 }}
          >
            <div className={`p-1.5 rounded-full mb-1 transition-colors duration-300 ${isActive ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
              <Icon size={isCore ? 24 : 14} />
            </div>
            
            <span className={`text-[10px] font-bold text-center leading-tight whitespace-nowrap ${isActive ? 'text-white' : 'text-slate-400'}`}>{node.label}</span>
            {node.subLabel && (
              <span className={`text-[8px] uppercase tracking-wider font-semibold mt-px ${
                node.type === 'skill' ? 'text-orange-400' : node.type === 'sub-agent' ? 'text-purple-400' : 'text-slate-500'
              }`}>
                {node.subLabel}
              </span>
            )}
            
            {/* Tooltip Description */}
            {isActive && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-2 w-48 bg-black/90 backdrop-blur text-white text-[10px] p-2 rounded border border-slate-600 z-50 text-center pointer-events-none shadow-xl"
              >
                {node.description}
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

export default ArchitectureView;
