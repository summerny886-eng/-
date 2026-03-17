
import React from 'react';
import { motion } from 'framer-motion';
import { ScenarioType } from '../types';
import { FLOW_STEPS } from '../constants';
import { BrainCircuit, Sparkles, SlidersHorizontal, Users, Workflow, FileText, Send, CheckCircle2, Eye, AlertTriangle, GitMerge, ClipboardList, Search, Database, MessageCircle, UserCheck, MessageSquare, Bot, Activity } from 'lucide-react';

interface ProcessFlowProps {
  activeScenario: ScenarioType | null;
  currentStepIndex: number;
}

const iconMap: Record<string, React.FC<any>> = {
  BrainCircuit, Sparkles, SlidersHorizontal, Users, Workflow, FileText, Send, CheckCircle2, 
  Eye, AlertTriangle, GitMerge, ClipboardList, 
  Search, Database, MessageCircle, UserCheck,
  MessageSquare, Bot
};

const ProcessFlow: React.FC<ProcessFlowProps> = ({ activeScenario, currentStepIndex }) => {
  const steps = activeScenario ? FLOW_STEPS[activeScenario] : [];

  if (!activeScenario) {
    return null;
  }

  return (
    <div className="h-full bg-white flex flex-col border-r border-slate-200">
      {/* Header */}
      <div className="h-16 flex items-center px-6 flex-shrink-0 bg-white border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mr-3 shadow-sm border border-indigo-100">
              <Activity size={20} />
          </div>
          <div>
              <h3 className="text-base font-bold text-slate-800 tracking-wide">执行流程监控</h3>
              <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">LIVE EXECUTION</div>
          </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-6 relative">
        {/* Continuous Vertical Line */}
        <div className="absolute left-[39px] top-6 bottom-0 w-0.5 bg-slate-100 z-0"></div>

        {steps.map((step, idx) => {
          const Icon = iconMap[step.icon] || Workflow;
          const isCompleted = currentStepIndex > step.triggerStepIndex;
          const isCurrent = currentStepIndex >= step.triggerStepIndex && (idx === steps.length - 1 || currentStepIndex < steps[idx + 1].triggerStepIndex);
          const isPending = currentStepIndex < step.triggerStepIndex;

          return (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative z-10 flex gap-4 pb-10 last:pb-0`}
            >
              {/* Status Icon */}
              <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-all duration-500 z-10 shadow-sm
                ${isCompleted ? 'border-green-500 bg-white text-green-500' : 
                  isCurrent ? 'border-indigo-500 bg-indigo-50 text-indigo-600 shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 
                  'border-slate-200 bg-white text-slate-300'}`}
              >
                 {isCompleted ? <CheckCircle2 size={14} /> : <Icon size={12} className={isCurrent ? 'animate-pulse' : ''} />}
              </div>

              {/* Content */}
              <div className={`flex-1 pt-0.5 transition-opacity duration-500 ${isPending ? 'opacity-30' : 'opacity-100'}`}>
                <div className="flex items-center justify-between mb-1">
                    <h4 className={`text-sm font-bold ${isCurrent ? 'text-indigo-700' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                        {step.label}
                    </h4>
                    {isCurrent && (
                        <span className="text-[9px] bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-200 uppercase font-mono font-bold">Running</span>
                    )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ProcessFlow;
