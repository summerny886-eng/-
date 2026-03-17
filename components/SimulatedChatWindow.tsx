
import React, { useEffect, useRef, useState } from 'react';
import { SimChat, SimClue } from '../types';
import { MoreHorizontal, Phone, Video, Search, Image as ImageIcon, Smile, User, PanelRight, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, MessageSquare, Target, ClipboardList, Zap, Filter, MessageCircle, Bot, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CustomerProfile from './CustomerProfile';
import ClueDetail from './ClueDetail';

interface SimulatedChatWindowProps {
  chat: SimChat | null;
  allChats?: SimChat[];
  openedChatIds?: string[];
  onCloseChat?: (id: string) => void;
  onSelectChat?: (id: string) => void;
  activeClue?: SimClue | null;
  onSelectClue?: (clueId: string | null) => void;
  showClues?: boolean;
  readOnly?: boolean;
  isProfileOpen?: boolean;
  setIsProfileOpen?: (isOpen: boolean) => void;
}

const SimulatedChatWindow: React.FC<SimulatedChatWindowProps> = ({ 
  chat, 
  allChats = [],
  openedChatIds = [],
  onCloseChat,
  onSelectChat,
  activeClue, 
  onSelectClue, 
  showClues = true, 
  readOnly = false,
  isProfileOpen = false,
  setIsProfileOpen
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [isClueDropdownOpen, setIsClueDropdownOpen] = useState(false);

  const toggleGroupCollapse = (e: React.MouseEvent, groupId: string) => {
      e.stopPropagation();
      setCollapsedGroups(prev => ({
          ...prev,
          [groupId]: !prev[groupId]
      }));
  };

  // Auto-open profile when chat or clue changes
  useEffect(() => {
    if (chat && setIsProfileOpen) {
      setIsProfileOpen(true);
    }
  }, [chat?.id, activeClue?.id]);

  // Scroll to active clue when it changes
  useEffect(() => {
    if (activeClue?.id && groupRefs.current[activeClue.id]) {
      setTimeout(() => {
        groupRefs.current[activeClue.id!]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [activeClue?.id]);

  useEffect(() => {
    if (scrollRef.current && !activeClue?.id) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat?.messages]);

  if (!chat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#f0f2f5] text-slate-500 p-8 overflow-y-auto">
        <div className="max-w-2xl w-full">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">欢迎使用营销工作台</h2>
            <div className="grid grid-cols-3 gap-6">
                {/* Quick Actions / Stats */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                        <MessageSquare size={24} />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">未读消息</h3>
                    <p className="text-3xl font-black text-blue-600">12</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                        <Target size={24} />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">今日新增线索</h3>
                    <p className="text-3xl font-black text-emerald-600">5</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                        <ClipboardList size={24} />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">待办任务</h3>
                    <p className="text-3xl font-black text-purple-600">3</p>
                </div>
            </div>
            
            <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Zap size={18} className="text-amber-500" />
                    快捷操作
                </h3>
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-sm font-medium transition-colors">新建群发任务</button>
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-sm font-medium transition-colors">查看数据报表</button>
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-sm font-medium transition-colors">客户标签管理</button>
                </div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex h-full bg-[#f0f2f5] overflow-hidden relative">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col h-full min-w-0 bg-[#f0f2f5]">
            {/* Session Tabs */}
            <div className="flex bg-[#dfe3e8] px-2 pt-2 gap-1 overflow-x-auto scrollbar-hide flex-shrink-0 border-b border-slate-200">
                {openedChatIds.map(id => {
                    const openedChat = allChats.find(c => c.id === id);
                    if (!openedChat) return null;
                    const isActive = chat?.id === id;
                    return (
                        <div 
                            key={id}
                            onClick={() => onSelectChat?.(id)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-t-md text-[11px] font-medium cursor-pointer transition-all min-w-[80px] max-w-[160px] border-x border-t ${isActive ? 'bg-white border-slate-200 text-slate-800 shadow-[0_-2px_4px_rgba(0,0,0,0.02)]' : 'bg-slate-200/40 border-transparent text-slate-500 hover:bg-slate-200/60'}`}
                        >
                            <MessageCircle size={12} className="shrink-0 opacity-60" />
                            <span className="truncate flex-1">{openedChat.name}</span>
                            <X 
                                size={12} 
                                className="shrink-0 hover:bg-slate-300/50 rounded-sm p-0.5 transition-colors" 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onCloseChat?.(id);
                                }}
                            />
                        </div>
                    );
                })}
            </div>

            {/* Header */}
            <div className="h-16 border-b border-slate-200/60 bg-white/95 backdrop-blur flex items-center justify-between px-6 shadow-sm flex-shrink-0 z-10">
                <div className="flex items-center gap-3">
                    <div 
                        className="font-bold text-lg text-slate-800 flex items-center gap-2 cursor-pointer hover:text-indigo-600 transition-colors"
                        onClick={() => onSelectClue && onSelectClue(null)}
                        title="返回客户档案"
                    >
                        {chat.name}
                        {chat.type === 'group' && <span className="text-xs font-normal text-slate-400 bg-slate-100 px-1.5 rounded-full">(128)</span>}
                    </div>
                    {chat.tags && !activeClue && !showClues && (
                        <div className="flex gap-1">
                            {chat.tags.map(tag => (
                                <span key={tag} className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full border border-blue-100 font-medium">{tag}</span>
                            ))}
                        </div>
                    )}
                    {activeClue && (
                        <div className="flex gap-1">
                            <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded-full border border-indigo-100 font-medium flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                                线索: {activeClue.id}
                            </span>
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                    {!showClues && (
                        <>
                            <div className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-slate-50 cursor-pointer transition-colors" title="搜索聊天记录">
                                <Search size={18} />
                            </div>
                            
                            {/* Toggle Profile Button - Renamed and Styled */}
                            <button 
                                onClick={() => setIsProfileOpen && setIsProfileOpen(!isProfileOpen)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all border text-xs font-bold shadow-sm relative group
                                    ${isProfileOpen 
                                        ? 'bg-indigo-50 text-indigo-600 border-indigo-100' 
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`}
                                title={isProfileOpen ? (activeClue ? "收起线索详情" : "收起客户档案") : (activeClue ? "展开线索详情" : "展开客户档案")}
                            >
                                {isProfileOpen ? <ChevronRight size={14} /> : <PanelRight size={16} />}
                                <span>{isProfileOpen ? '收起面板' : (activeClue ? '线索详情' : '客户档案')}</span>
                            </button>
                            
                            <div className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-slate-50 cursor-pointer transition-colors" title="更多选项">
                                <MoreHorizontal size={18} />
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Clue Navigation Bar */}
            {showClues && (() => {
                const chatClues = Array.from(new Set(chat.messages.map(m => m.clueId).filter(Boolean))) as string[];
                if (chatClues.length === 0) return null;

                const clueDetails = chatClues.map(cId => {
                    const clueMessages = chat.messages.filter(m => m.clueId === cId);
                    const agentMessage = clueMessages.find(m => m.sender === 'me' && !m.isAI);
                    const anyMeMessage = clueMessages.find(m => m.sender === 'me');
                    
                    let agentName = '未知顾问';
                    if (agentMessage) {
                        agentName = agentMessage.name;
                    } else if (anyMeMessage) {
                        agentName = anyMeMessage.name;
                    }
                    
                    return {
                        id: cId,
                        agentName
                    };
                });

                return (
                    <div className="min-h-[48px] py-2.5 border-b border-slate-200/60 bg-slate-50/80 flex items-start sm:items-center px-6 gap-3 flex-shrink-0 z-20 relative flex-col sm:flex-row">
                        <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
                            <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5 shrink-0">
                                <Filter size={14} /> 本会话线索 ({chatClues.length}):
                            </span>
                            
                            <div className="relative">
                                <button 
                                    onClick={() => setIsClueDropdownOpen(!isClueDropdownOpen)}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors shadow-sm"
                                >
                                    {activeClue ? `线索: ${activeClue.id}` : '全部对话'}
                                    <ChevronDown size={14} className={`transition-transform ${isClueDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {isClueDropdownOpen && (
                                        <>
                                            <div className="fixed inset-0 z-10" onClick={() => setIsClueDropdownOpen(false)}></div>
                                            <motion.div 
                                                initial={{ opacity: 0, y: 5 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 5 }}
                                                className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-lg border border-slate-100 z-20 py-2 max-h-64 overflow-y-auto"
                                            >
                                                <button
                                                    onClick={() => {
                                                        if (onSelectClue) onSelectClue(null);
                                                        setIsClueDropdownOpen(false);
                                                    }}
                                                    className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-slate-50 transition-colors ${!activeClue ? 'text-indigo-600 bg-indigo-50/50' : 'text-slate-600'}`}
                                                >
                                                    全部对话 (取消筛选)
                                                </button>
                                                <div className="h-px bg-slate-100 my-1"></div>
                                                {clueDetails.map((clue) => (
                                                    <button
                                                        key={clue.id}
                                                        onClick={() => {
                                                            if (onSelectClue) onSelectClue(clue.id);
                                                            setIsClueDropdownOpen(false);
                                                            setTimeout(() => {
                                                                groupRefs.current[clue.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                                            }, 50);
                                                        }}
                                                        className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-slate-50 transition-colors flex items-center justify-between ${
                                                            activeClue?.id === clue.id
                                                                ? 'text-indigo-600 bg-indigo-50/50'
                                                                : 'text-slate-600'
                                                        }`}
                                                    >
                                                        <div className="flex flex-col gap-0.5">
                                                            <span>线索: {clue.id}</span>
                                                            <span className="text-[10px] opacity-70">顾问: {clue.agentName}</span>
                                                        </div>
                                                        {activeClue?.id === clue.id && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>}
                                                    </button>
                                                ))}
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Quick scroll buttons for the first few clues if not too many */}
                        <div className="flex-1 flex items-center gap-2 overflow-x-auto min-w-0 pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                            {clueDetails.map((clue) => (
                                <button
                                    key={clue.id}
                                    onClick={() => {
                                        if (onSelectClue) onSelectClue(clue.id);
                                        setTimeout(() => {
                                            groupRefs.current[clue.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                        }, 50);
                                    }}
                                    className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap border shadow-sm flex items-center gap-1.5 ${
                                        activeClue?.id === clue.id
                                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-1 ring-indigo-400'
                                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-800'
                                    }`}
                                >
                                    <span>{clue.id}</span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${activeClue?.id === clue.id ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                                        {clue.agentName}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            })()}

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
                {(() => {
                    if (!chat) return null;
                    const groups: { clueId?: string, messages: typeof chat.messages }[] = [];
                    let currentGroup: { clueId?: string, messages: typeof chat.messages } | null = null;

                    chat.messages.forEach(msg => {
                        const effectiveClueId = showClues ? msg.clueId : undefined;
                        if (!currentGroup || currentGroup.clueId !== effectiveClueId) {
                            currentGroup = { clueId: effectiveClueId, messages: [] };
                            groups.push(currentGroup);
                        }
                        currentGroup.messages.push(msg);
                    });

                    return groups.map((group, gIdx) => {
                        const isClueGroup = !!group.clueId;
                        const isActiveClue = activeClue && activeClue.id === group.clueId;
                        const hasOtherClue = group.clueId && (!activeClue || group.clueId !== activeClue.id);
                        
                        const isBlue = gIdx % 2 === 0;
                        const accentColor = isBlue ? 'bg-blue-500' : 'bg-emerald-500';
                        const bgColor = isBlue ? 'bg-blue-50/30' : 'bg-emerald-50/30';
                        const hoverBgColor = isBlue ? 'hover:bg-blue-50/60' : 'hover:bg-emerald-50/60';
                        const textColor = isBlue ? 'text-blue-700' : 'text-emerald-700';
                        const tagBgColor = isBlue ? 'bg-blue-100' : 'bg-emerald-100';

                        const isCollapsed = isClueGroup && collapsedGroups[group.clueId!];

                        return (
                            <div 
                                key={`group-${gIdx}`} 
                                ref={el => groupRefs.current[group.clueId || `no-clue-${gIdx}`] = el}
                                className={`relative transition-all duration-300 ${isClueGroup ? `p-5 rounded-2xl mb-6 cursor-pointer border border-slate-100 shadow-sm ${bgColor} ${hoverBgColor}` : 'mb-6'} ${isActiveClue ? 'ring-2 ring-indigo-400 shadow-md scale-[1.01] bg-white' : ''} ${hasOtherClue && activeClue ? 'opacity-40 grayscale-[30%]' : ''}`}
                                onClick={() => {
                                    if (group.clueId && onSelectClue && showClues) {
                                        onSelectClue(group.clueId);
                                        setTimeout(() => {
                                            groupRefs.current[group.clueId!]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                        }, 50);
                                    }
                                }}
                            >
                                {isClueGroup && (
                                    <div className={`flex items-center justify-between ${isCollapsed ? '' : 'mb-5 pb-3 border-b border-slate-200/50'}`}>
                                        <div className="flex items-center gap-2">
                                            <div className={`w-1.5 h-4 rounded-full ${accentColor}`}></div>
                                            <div className={`text-xs font-bold px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 ${tagBgColor} ${textColor}`}>
                                                <Target size={12} />
                                                线索: {group.clueId}
                                            </div>
                                            <span className="text-[10px] text-slate-400 font-medium ml-2">包含 {group.messages.length} 条对话</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {isActiveClue ? (
                                                <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-3 py-1 rounded-full flex items-center gap-1">
                                                    <PanelRight size={14} />
                                                    正在查看详情
                                                </span>
                                            ) : (
                                                <span className="text-xs text-slate-400 font-medium group-hover:text-indigo-500 transition-colors flex items-center gap-1">
                                                    点击查看详情 <ChevronRight size={14} />
                                                </span>
                                            )}
                                            <button 
                                                onClick={(e) => toggleGroupCollapse(e, group.clueId!)}
                                                className="p-1.5 rounded-full hover:bg-black/5 text-slate-400 hover:text-slate-600 transition-colors"
                                                title={isCollapsed ? "展开对话" : "折叠对话"}
                                            >
                                                {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {!isClueGroup && showClues && (
                                    <div className="flex items-center justify-center mb-6 relative">
                                        <div className="absolute inset-0 flex items-center">
                                            <div className="w-full border-t border-dashed border-slate-200"></div>
                                        </div>
                                        <div className="relative bg-[#f0f2f5] px-4 text-[10px] font-bold text-slate-400 flex items-center gap-1.5 rounded-full border border-slate-200 py-1">
                                            <MessageCircle size={12} />
                                            常规对话 (未生成线索)
                                        </div>
                                    </div>
                                )}
                                
                                <AnimatePresence initial={false}>
                                    {!isCollapsed && (
                                        <motion.div 
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="space-y-6 overflow-hidden"
                                        >
                                            {group.messages.map(msg => {
                                        const isHighlightedClue = showClues && activeClue && msg.clueId === activeClue.id;

                                        return (
                                        <motion.div 
                                            key={msg.id} 
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`flex gap-3 relative ${msg.sender === 'me' ? 'flex-row-reverse' : ''}`}
                                        >
                                            {/* Avatar */}
                                            <img src={msg.avatar} alt={msg.name} className={`w-9 h-9 rounded-full object-cover flex-shrink-0 shadow-sm border ${isHighlightedClue ? 'border-indigo-400' : 'border-white'}`} />
                                            
                                            <div className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'} max-w-[70%]`}>
                                                <div className="flex items-center gap-2 mb-1 px-1 mt-1">
                                                    <span className={`text-xs font-medium ${isHighlightedClue ? 'text-indigo-600' : 'text-slate-400'}`}>{msg.name}</span>
                                                    {msg.isAI && (
                                                        <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded flex items-center gap-0.5 border border-indigo-100">
                                                            <Bot size={10} /> AI助理
                                                        </span>
                                                    )}
                                                    <span className="text-[10px] text-slate-300">{msg.time}</span>
                                                </div>
                                                
                                                {msg.type === 'text' ? (
                                                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm relative group
                                                        ${msg.sender === 'me' 
                                                            ? (isHighlightedClue ? 'bg-indigo-500 text-white rounded-tr-sm' : 'bg-[#95ec69] text-black rounded-tr-sm') 
                                                            : (isHighlightedClue ? 'bg-indigo-50 text-indigo-900 border-indigo-200 rounded-tl-sm border' : 'bg-white text-slate-800 rounded-tl-sm border border-slate-100')}`}>
                                                        {msg.content}
                                                    </div>
                                                ) : (
                                                    <div className={`bg-white p-3 rounded-2xl shadow-sm border w-64 hover:shadow-md transition-shadow cursor-pointer
                                                        ${isHighlightedClue ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-slate-100'}`} title="点击查看详情">
                                                        <h4 className="font-bold text-sm mb-2 line-clamp-2">{msg.content}</h4>
                                                        {msg.image && (
                                                            <div className="w-full h-32 bg-slate-100 rounded-lg mb-2 overflow-hidden relative">
                                                                <img src={msg.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                                                <div className="absolute bottom-0 right-0 bg-black/50 text-white text-[9px] px-1.5 py-0.5 rounded-tl-lg backdrop-blur-sm">365淘房</div>
                                                            </div>
                                                        )}
                                                        <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-2">
                                                            <div className="flex items-center gap-1.5">
                                                                <span className="w-4 h-4 bg-[#ff9900] rounded-full text-[8px] flex items-center justify-center text-white font-bold">3</span>
                                                                <span className="text-xs text-slate-400 font-medium">365淘房</span>
                                                            </div>
                                                            <span className="text-xs text-blue-500 hover:text-blue-600 font-medium">查看详情</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )})}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    });
                })()}
            </div>

            {/* Input Area (Mock) */}
            {!readOnly && (
                <div className="h-40 bg-white border-t border-slate-200/60 flex flex-col flex-shrink-0 z-10">
                    <div className="h-10 flex items-center px-4 gap-4 text-slate-400 border-b border-slate-50">
                        <Smile size={20} className="cursor-pointer hover:text-slate-600 transition-colors" title="发送表情" />
                        <ImageIcon size={20} className="cursor-pointer hover:text-slate-600 transition-colors" title="发送图片" />
                        <Video size={20} className="cursor-pointer hover:text-slate-600 transition-colors" title="视频通话" />
                        <Phone size={20} className="cursor-pointer hover:text-slate-600 transition-colors" title="语音通话" />
                    </div>
                    <div className="flex-1 p-4">
                        <textarea className="w-full h-full resize-none outline-none text-sm bg-transparent placeholder-slate-300" placeholder="输入消息..."></textarea>
                    </div>
                    <div className="h-12 flex justify-end px-4 items-center">
                        <button className="bg-slate-100 text-slate-400 px-6 py-1.5 rounded-full text-sm cursor-not-allowed hover:bg-slate-200 transition-colors font-bold" title="发送消息">发送</button>
                    </div>
                </div>
            )}
        </div>

        {/* Right Sidebar: Customer Profile or Clue Detail (Collapsible) */}
        <AnimatePresence initial={false}>
            {isProfileOpen && (
                <motion.div 
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 320, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="flex-shrink-0 h-full border-l border-slate-100 bg-white overflow-hidden z-20 shadow-[-4px_0_24px_rgba(0,0,0,0.02)]"
                >
                    <div className="w-[320px] h-full flex flex-col">
                        {activeClue ? (
                            <ClueDetail clue={activeClue} />
                        ) : (
                            <CustomerProfile chat={chat} onClose={() => setIsProfileOpen && setIsProfileOpen(false)} />
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
};

export default SimulatedChatWindow;
