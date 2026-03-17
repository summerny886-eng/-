
import React from 'react';
import { ScenarioType } from '../types';
import { Plus, Search } from 'lucide-react';

interface TaskItem {
    id: string;
    type: ScenarioType;
    title: string;
    desc: string;
    icon: any;
    color: string;
    bg: string;
}

interface TaskListProps {
  onViewTask: (type: ScenarioType) => void;
  TASKS: TaskItem[];
}

const TaskList: React.FC<TaskListProps> = ({ onViewTask, TASKS }) => {
  return (
    <div className="w-full h-full flex flex-col bg-[#f7f9fc]">
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 bg-[#f7f9fc] flex-shrink-0">
         <div className="font-bold text-slate-800 text-lg">任务中心</div>
         <div className="w-8 h-8 bg-white text-indigo-600 border border-slate-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-indigo-600 hover:text-white transition-colors shadow-sm" title="新建任务">
             <Plus size={16} />
         </div>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
         <div className="relative">
             <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
             <input type="text" placeholder="搜索历史任务..." className="w-full pl-9 pr-3 py-2 bg-white rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors border border-slate-200/60 focus:border-indigo-100 shadow-sm" />
         </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-2">
        <div className="mb-6">
            <div className="px-2 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">最近执行记录</div>
            
            {(!TASKS || TASKS.length === 0) ? (
                <div className="flex flex-col items-center justify-center py-10 opacity-50">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm border border-slate-100">
                        <Search size={20} className="text-slate-300" />
                    </div>
                    <span className="text-xs text-slate-400">暂无任务记录</span>
                </div>
            ) : (
                <div className="space-y-2">
                    {TASKS.map((task) => {
                        const Icon = task.icon;
                        return (
                          <div 
                            key={task.id}
                            onClick={() => onViewTask(task.type)}
                            className="group flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-sm cursor-pointer transition-all"
                            title={`查看执行记录: ${task.title}`}
                          >
                            <div className={`w-10 h-10 rounded-full ${task.bg} ${task.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                              {Icon && <Icon size={18} />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-slate-700 text-sm group-hover:text-indigo-700 truncate">{task.title}</h3>
                                <p className="text-[10px] text-slate-500 truncate mt-0.5">{task.desc}</p>
                            </div>
                            <div className="px-2 py-1 rounded-full bg-slate-50 text-[10px] text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">查看</div>
                          </div>
                        );
                    })}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default TaskList;
