import React from 'react';
import { LayoutGrid, Headphones, CheckSquare, Send, Repeat, Clock, Activity, Moon, MessageSquare, CheckCircle, UserPlus, ChevronDown, ListFilter } from 'lucide-react';

interface StatusSidebarProps {
    activeTab: 'private' | 'group' | 'tasks' | 'clues';
    activeStatusFilter: string;
    onSelectStatus: (statusId: string) => void;
}

export const STATUS_OPTIONS: Record<string, { id: string; label: string; icon: React.ReactNode; hasSub?: boolean }[]> = {
    private: [
        { id: 'all', label: '全部', icon: <LayoutGrid size={16} /> },
        { id: 'serving', label: '当前接待', icon: <Headphones size={16} />, hasSub: true },
        { id: 'pending_judge', label: '线索待判定', icon: <CheckSquare size={16} /> },
        { id: 'pending_dispatch', label: '线索待派发', icon: <Send size={16} /> },
        { id: 'matching', label: '撮合流程中', icon: <Repeat size={16} /> },
        { id: 'pending_followup', label: '待跟进需求', icon: <Clock size={16} />, hasSub: true },
    ],
    group: [
        { id: 'all', label: '全部', icon: <LayoutGrid size={16} /> },
        { id: 'active', label: '活跃群', icon: <Activity size={16} /> },
        { id: 'silent', label: '沉寂群', icon: <Moon size={16} /> },
        { id: 'pending_reply', label: '待回复', icon: <MessageSquare size={16} /> },
    ],
    clues: [
        { id: 'all', label: '全部', icon: <LayoutGrid size={16} /> },
        { id: 'pending_op_assign', label: '待运营分配', icon: <UserPlus size={16} /> },
        { id: 'all_assigned', label: '全部已分配', icon: <CheckCircle size={16} /> },
        { id: 'month_assigned', label: '本月已分配', icon: <Clock size={16} /> },
        { id: 'day_assigned', label: '近1天分配', icon: <Activity size={16} /> },
        { id: '3days_pending_judge', label: '近3天分配待判客', icon: <CheckSquare size={16} /> },
        { id: 'pending_agent_followup', label: '待小B跟进', icon: <Headphones size={16} /> },
    ],
    tasks: [
        { id: 'all', label: '全部', icon: <LayoutGrid size={16} /> },
        { id: 'pending', label: '待处理', icon: <Clock size={16} /> },
        { id: 'completed', label: '已完成', icon: <CheckCircle size={16} /> },
    ]
};

const TAB_TITLES: Record<string, string> = {
    private: '会话分组',
    group: '群聊分组',
    clues: '线索分组',
    tasks: '任务分组'
};

const StatusSidebar: React.FC<StatusSidebarProps> = ({ activeTab, activeStatusFilter, onSelectStatus }) => {
    const options = STATUS_OPTIONS[activeTab] || [];
    const title = TAB_TITLES[activeTab] || '分组';

    return (
        <div className="w-[180px] flex-shrink-0 bg-white border-r border-slate-200 z-40 flex flex-col h-full">
            <div className="h-16 flex items-center px-5 border-b border-transparent">
                <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <ListFilter size={16} className="text-slate-500" />
                    {title}
                </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto py-2 px-3 space-y-1">
                {options.map((option) => {
                    const isActive = activeStatusFilter === option.id;
                    return (
                        <button
                            key={option.id}
                            onClick={() => onSelectStatus(option.id)}
                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors
                                ${isActive 
                                    ? 'bg-blue-50 text-blue-600 font-medium' 
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                        >
                            <div className="flex items-center gap-3">
                                <span className={`${isActive ? 'text-blue-500' : 'text-slate-400'}`}>
                                    {option.icon}
                                </span>
                                <span>{option.label}</span>
                            </div>
                            {option.hasSub && (
                                <ChevronDown size={14} className={isActive ? 'text-blue-400' : 'text-slate-400'} />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default StatusSidebar;
