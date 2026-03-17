import React from 'react';
import { SimClue } from '../types';
import { Search, Plus, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ClueListProps {
  clues: SimClue[];
  activeClueId: string | null;
  onSelectClue: (id: string) => void;
}

const ClueList: React.FC<ClueListProps> = ({ clues, activeClueId, onSelectClue }) => {
  // Sort clues by createdAt (mock sorting for demo)
  const sortedClues = [...clues].sort((a, b) => {
      if (a.createdAt === '刚刚') return -1;
      if (b.createdAt === '刚刚') return 1;
      return 0; 
  });

  return (
    <div className="w-full h-full flex flex-col bg-[#f7f9fc]">
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 bg-[#f7f9fc] flex-shrink-0 border-b border-slate-200/60">
         <div className="relative flex-1 mr-2">
             <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
             <input type="text" placeholder="搜索线索" title="搜索线索" className="w-full pl-9 pr-3 py-2 bg-white rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-slate-600 border border-slate-200/60 focus:border-indigo-100 shadow-sm" />
         </div>
         <div className="w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors shadow-sm text-slate-400" title="筛选线索">
             <Filter size={16} />
         </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
          <AnimatePresence>
          {sortedClues.map(clue => (
              <motion.div 
                layout
                key={clue.id} 
                onClick={() => onSelectClue(clue.id)}
                className={`flex flex-col gap-2 px-3 py-3 mb-2 cursor-pointer transition-all rounded-xl relative group border
                    ${activeClueId === clue.id 
                        ? 'bg-white shadow-sm border-indigo-200' 
                        : 'bg-white/60 border-transparent hover:bg-white hover:shadow-sm hover:border-slate-200'}`}
                title={`查看线索: ${clue.id}`}
              >
                  <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-bold">
                              {clue.id}
                          </span>
                          <span className={`text-[10px] font-medium ${clue.status === 'active' ? 'text-green-600' : 'text-slate-400'}`}>
                              {clue.status === 'active' ? '跟进中' : '已结束'}
                          </span>
                      </div>
                      <span className="text-[10px] text-slate-400">{clue.createdAt}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1">
                      <img src={clue.userAvatar} alt={clue.userName} className="w-8 h-8 rounded-full object-cover bg-slate-100 border border-slate-100" />
                      <div className="flex-1 min-w-0">
                          <h4 className={`text-sm font-bold truncate ${activeClueId === clue.id ? 'text-slate-900' : 'text-slate-700'}`}>{clue.userName}</h4>
                          <p className="text-[11px] text-slate-500 truncate">来源: {clue.source}</p>
                      </div>
                  </div>
                  
                  {clue.boundAgents.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                          {clue.boundAgents.map((agent, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">
                                  {agent}
                              </span>
                          ))}
                      </div>
                  )}
              </motion.div>
          ))}
          </AnimatePresence>
      </div>
    </div>
  );
};

export default ClueList;
