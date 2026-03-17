
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { ChatMessage, ScenarioType } from '../types';
import { User, MessageCircle, MoreHorizontal, Search, Bot, Image, Check, Sparkles, LayoutDashboard, FileEdit, Building2, MapPin, SlidersHorizontal, Edit2, X, Users, ArrowUpCircle, Quote, History, MousePointer2, Send, Lightbulb, Zap, Loader2, CheckCircle2, Clock, Link as LinkIcon, Home, Plus, Hash, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuickTask {
    id: string;
    type: ScenarioType;
    title: string;
    desc: string;
    icon: any;
    color: string;
    bg: string;
}

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isThinking: boolean;
  scenario: ScenarioType | null;
  isManualMode: boolean;
  onManualStep: () => void;
  quickTasks: QuickTask[];
  onStartTask: (type: ScenarioType) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isThinking, scenario, isManualMode, onManualStep, quickTasks, onStartTask }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Input State
  const [inputValue, setInputValue] = useState('');
  const [showContextPicker, setShowContextPicker] = useState(false);
  const [activeContext, setActiveContext] = useState<{id: string, label: string, count: string} | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    
    const lastMsg = messages[messages.length - 1];
    if (!isManualMode && lastMsg && lastMsg.sender === 'agent' && lastMsg.card?.type === 'profile-list' && lastMsg.card.data) {
        if (!activeContext) {
             setActiveContext({
                id: 'ctx-' + Date.now(),
                label: lastMsg.card.data['项目'] || '目标人群',
                count: lastMsg.card.data['覆盖人数'] || 'User Group'
            });
        }
    }
  }, [messages, isThinking, isManualMode, activeContext]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setShowContextPicker(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const availableContexts = useMemo(() => {
    const list = [
        { id: 'h1', label: '七楼望湖-学区关注组', count: '128 人', source: '历史记录', time: '昨天', type: 'history' },
        { id: 'h2', label: '城南中心-投资客群', count: '56 人', source: '历史记录', time: '3天前', type: 'history' },
        { id: 'h3', label: '万科都会星舰-意向组', count: '210 人', source: '历史记录', time: '上周', type: 'history' }
    ];
    
    messages.forEach(msg => {
        if (msg.card?.type === 'profile-list' && msg.card.data) {
             list.unshift({
                id: msg.id,
                label: msg.card.data['项目'] ? `${msg.card.data['项目']}-人群包` : '本次圈选人群',
                count: msg.card.data['覆盖人数'] || '0',
                source: '本次会话',
                time: '刚刚',
                type: 'session'
             });
        }
    });
    
    return list;
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInputValue(val);
    if (val.endsWith('#')) {
        setShowContextPicker(true);
    } else if (val.includes('#') && showContextPicker) {
        // Keep open
    } else if (!val.includes('#')) {
        setShowContextPicker(false);
    }
  };

  const handleTriggerContext = () => {
    if (!showContextPicker) {
        setInputValue(prev => prev + (prev.endsWith(' ') || prev === '' ? '#' : ' #'));
        setShowContextPicker(true);
        textareaRef.current?.focus();
    } else {
        setShowContextPicker(false);
    }
  };

  const handleSelectContext = (ctx: any) => {
    setActiveContext({
        id: ctx.id,
        label: ctx.label,
        count: ctx.count
    });
    const parts = inputValue.split('#');
    if (parts.length > 1) {
        parts.pop();
        setInputValue(parts.join(''));
    } else {
        setInputValue('');
    }
    setShowContextPicker(false);
    if (textareaRef.current) textareaRef.current.focus();
  };

  const handleSendMessage = () => {
    if ((!inputValue.trim() && !activeContext) || isThinking) {
        // In Manual Mode with Scenario Active, Empty Send = Next Step
        if (isManualMode && scenario) {
            onManualStep();
            setInputValue('');
            setActiveContext(null);
            return;
        }
        return;
    }
    // Logic for sending actual message (not implemented for demo flow usually)
    // But if manual mode active, we treat as next step trigger primarily
    if (isManualMode && scenario) {
        onManualStep();
        setInputValue('');
        setActiveContext(null);
    }
  };

  const renderMessageContent = (content: string, sender: 'user' | 'agent' | 'system') => {
    const parts = content.split(/(#\S+)/g);
    return parts.map((part, i) => {
      if (part.startsWith('#')) {
        return (
          <span key={i} className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-bold mx-0.5 transform translate-y-[-1px]
             ${sender === 'user' 
                ? 'bg-white/20 text-white border border-white/30' 
                : 'bg-indigo-50 text-indigo-600 border border-indigo-200'}`}>
             <Users size={10} className="mr-1" />
             {part}
          </span>
        );
      }
      return part;
    });
  };

  const renderCard = (card: NonNullable<ChatMessage['card']>) => {
    const isParamConfirm = card.type === 'parameter-confirmation';
    const canQuote = card.type === 'profile-list' || card.type === 'parameter-confirmation';
    
    if (card.type === 'notification') {
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="mt-3 bg-slate-900 rounded-xl overflow-hidden shadow-lg w-full max-w-sm border border-slate-700 ring-1 ring-slate-800"
        >
           <div className="px-4 py-3 bg-slate-800 border-b border-slate-700 flex items-center gap-2">
               <Zap size={16} className="text-yellow-400 fill-yellow-400" />
               <span className="text-sm font-bold text-slate-100">{card.title}</span>
           </div>
           <div className="p-4 space-y-4">
               {card.items?.map((item) => {
                  const isDone = item.subtitle.includes('就绪') || item.subtitle.includes('Done') || item.subtitle.includes('✅') || item.subtitle.includes('已发送') || item.subtitle.includes('已发布');
                  const isRunning = item.subtitle.includes('进行中') || item.subtitle.includes('Running') || item.subtitle.includes('🔄') || item.subtitle.includes('发送中') || item.subtitle.includes('监听中');
                  
                  return (
                    <div key={item.id} className="flex items-center gap-3">
                        <div className="w-5 flex justify-center">
                            {isDone ? <CheckCircle2 size={18} className="text-green-500" /> :
                             isRunning ? <Loader2 size={18} className="text-blue-400 animate-spin" /> :
                             <Clock size={18} className="text-slate-600" />}
                        </div>
                        <div className="flex-1 flex justify-between items-center">
                            <span className={`text-sm font-medium ${!isDone && !isRunning ? 'text-slate-500' : 'text-slate-200'}`}>{item.title}</span>
                            <span className={`text-xs font-mono ${isDone ? 'text-green-400' : isRunning ? 'text-blue-400' : 'text-slate-600'}`}>{item.subtitle}</span>
                        </div>
                    </div>
                  );
               })}
           </div>
        </motion.div>
      );
    }

    if (card.type === 'property' && card.property) {
        const { title, imageUrl, tags, price, layout, area, subtitle, source } = card.property;
        const is365 = source === '365淘房' || source === '房源字典';
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mt-3 bg-white rounded-xl border border-indigo-100 overflow-hidden shadow-md w-full max-w-sm ring-1 ring-indigo-50"
          >
             <div className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-white border-b border-indigo-100 flex items-center gap-2">
                <Home size={16} className="text-indigo-600" />
                <span className="text-sm font-bold text-indigo-900">{card.title}</span>
             </div>
             
             <div className="p-4">
                 <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden mb-4 hover:shadow-md transition-shadow">
                     <div className="p-3">
                         <div className="flex items-center gap-2 mb-2">
                             <div className={`w-6 h-5 rounded-sm flex items-center justify-center text-white text-[9px] font-bold ${is365 ? 'bg-[#ff9900]' : 'bg-orange-500'}`}>
                                 {is365 ? '365' : '房'}
                             </div>
                             <span className="text-xs text-slate-500 font-medium">{source || '房源库'}</span>
                         </div>
                         <h3 className="text-sm font-bold text-slate-900 leading-snug mb-2">{title}</h3>
                         <div className="w-full aspect-video bg-slate-200 rounded-lg mb-2 overflow-hidden relative">
                             <img src={imageUrl} alt="Property" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                             <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded backdrop-blur-sm">精选</div>
                         </div>
                         <div className="flex flex-wrap gap-1 mb-2">
                             {tags.map((tag, i) => {
                                 let className = "bg-[#f0f2f5] text-[#64748b]";
                                 if (i === 0) className = "bg-[#ff6600] text-white";
                                 else if (i === 1) className = "bg-[#10b981] text-white";
                                 return (
                                    <span key={i} className={`text-[10px] px-1.5 py-0.5 rounded-[2px] ${className}`}>
                                        {tag}
                                    </span>
                                 )
                             })}
                         </div>
                         <div className="text-xs text-slate-500 mb-2 truncate">{subtitle}</div>
                         <div className="flex items-center mt-2 h-5">
                             <span className="text-lg font-bold text-[#ff6600] leading-none">{price}</span>
                             <div className="w-px h-3 bg-slate-300 mx-3"></div>
                             <span className="text-sm text-slate-600 font-medium leading-none">{layout}</span>
                             <div className="w-px h-3 bg-slate-300 mx-3"></div>
                             <span className="text-sm text-slate-600 font-medium leading-none">{area}</span>
                         </div>
                     </div>
                     <div className="bg-[#fcfcfc] px-3 py-2 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-400">
                         <div className="w-4 h-4 bg-[#ff9900] rounded-sm flex items-center justify-center text-white text-[8px] font-bold">365</div>
                         <span>365淘房</span>
                     </div>
                 </div>

                 {card.content && (
                    <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 whitespace-pre-wrap leading-relaxed">
                        {card.content}
                    </div>
                 )}

                 {card.actions && (
                    <div className="flex gap-3 mt-4 pt-3 border-t border-slate-100">
                    {card.actions.map((action, idx) => (
                        <button 
                        key={idx} 
                        onClick={() => isManualMode && onManualStep()}
                        className={`flex-1 text-xs py-2 rounded-lg font-medium transition-all shadow-sm
                            ${idx === card.actions!.length - 1 
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                        >
                        {action}
                        </button>
                    ))}
                    </div>
                )}
             </div>
          </motion.div>
        );
    }

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="mt-3 bg-white rounded-xl border border-indigo-100 overflow-hidden shadow-md w-full max-w-sm ring-1 ring-indigo-50"
      >
        <div className={`px-4 py-3 border-b flex items-center justify-between ${isParamConfirm ? 'bg-orange-50 border-orange-100' : 'bg-gradient-to-r from-indigo-50 to-white border-indigo-100'}`}>
            <div className="flex items-center gap-2">
                {card.type === 'selection' || card.type === 'profile-list' ? <LayoutDashboard size={16} className="text-indigo-600" /> : 
                 isParamConfirm ? <SlidersHorizontal size={16} className="text-orange-600" /> :
                 <FileEdit size={16} className="text-indigo-600" />}
                <span className={`text-sm font-bold ${isParamConfirm ? 'text-orange-900' : 'text-indigo-900'}`}>{card.title}</span>
            </div>
            {canQuote && card.data && (
                <button 
                  onClick={() => handleSelectContext({
                      id: 'ctx-' + Date.now(),
                      label: card.data!['项目'] || '目标人群',
                      count: card.data!['覆盖人数'] || 'N/A'
                  })}
                  className={`p-1.5 rounded-md transition-colors flex items-center gap-1 text-[10px] font-medium border
                    ${isParamConfirm 
                        ? 'text-orange-600 border-orange-200 hover:bg-orange-100' 
                        : 'text-indigo-600 border-indigo-200 hover:bg-indigo-100'}`}
                  title="引用此数据"
                >
                    <Quote size={12} /> 引用
                </button>
            )}
        </div>
        
        <div className="p-4">
          {isParamConfirm && card.data && (
             <div className="flex flex-col gap-3">
                {Object.entries(card.data).map(([key, value]) => {
                    const isDefault = key.includes('(默认)') || key.includes('(Default)');
                    const displayKey = key.replace(' (默认)', '').replace(' (Default)', '');
                    
                    return (
                        <div key={key} className="flex justify-between items-center bg-white border border-slate-200 p-3 rounded-lg hover:border-orange-300 transition-colors group cursor-pointer shadow-sm">
                           <div>
                              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1">
                                  {displayKey}
                                  {isDefault && <span className="bg-blue-100 text-blue-600 px-1 rounded text-[8px] font-bold">AI预设</span>}
                              </div>
                              <div className={`text-sm font-bold mt-0.5 ${isDefault ? 'text-blue-600' : 'text-slate-800'}`}>{value}</div>
                           </div>
                           <div className="flex items-center gap-2">
                               {isDefault && <span className="text-[9px] text-slate-300 group-hover:text-blue-400 transition-colors">点击修改</span>}
                               <Edit2 size={14} className="text-slate-300 group-hover:text-orange-500 transition-colors" />
                           </div>
                        </div>
                    );
                })}
             </div>
          )}

          {card.type === 'profile-list' && card.items && (
            <div className="flex flex-col gap-3">
               {card.data && (
                  <div className="flex justify-between items-center bg-indigo-50/50 p-2 rounded text-xs text-indigo-900 font-medium mb-1 border border-indigo-100">
                      <span>🎯 目标项目: {card.data['项目'] || '云锦东方'}</span>
                      <span>共 {card.data['覆盖人数']}</span>
                  </div>
               )}
               {card.items.map((item) => (
                 <div key={item.id} className="flex items-start gap-3 p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold flex-shrink-0">
                        {item.title[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                       <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                       <div className="flex flex-wrap gap-1 mt-1">
                          {item.tags?.map((tag, i) => (
                             <span key={i} className="text-[9px] text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded-full">{tag}</span>
                          ))}
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          )}
          
          {card.type === 'content' && (
             <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 font-medium text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                 {card.content}
             </div>
          )}

          {card.actions && (
            <div className="flex gap-3 mt-4 pt-3 border-t border-slate-100">
              {card.actions.map((action, idx) => (
                <button 
                  key={idx} 
                  onClick={() => isManualMode && onManualStep()}
                  className={`flex-1 text-xs py-2 rounded-lg font-medium transition-all shadow-sm
                    ${idx === card.actions!.length - 1 
                      ? (isParamConfirm ? 'bg-orange-600 text-white hover:bg-orange-700' : 'bg-indigo-600 text-white hover:bg-indigo-700')
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  {action}
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#f8fafc] relative">
      
      {/* QUICK TASKS BAR - TOP OF THE PAGE */}
      {!scenario && (
        <div className="flex-shrink-0 p-4 border-b border-slate-100 bg-white">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">快捷指令 / Quick Tasks</div>
            <div className="grid grid-cols-1 gap-2">
                {quickTasks.map((task) => (
                    <div 
                        key={task.id}
                        onClick={() => onStartTask(task.type)}
                        className="group flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-300 hover:shadow-md cursor-pointer transition-all"
                        title={`执行任务: ${task.title}`}
                    >
                        <div className={`w-8 h-8 rounded-lg ${task.bg} ${task.color} flex items-center justify-center flex-shrink-0`}>
                            <task.icon size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-slate-700 text-xs group-hover:text-indigo-700 truncate">{task.title}</h3>
                            <p className="text-[10px] text-slate-500 truncate">{task.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* 消息流 */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
             {messages.length === 0 && !scenario && (
                <div className="flex flex-col items-center justify-center h-48 text-slate-400 gap-4 opacity-50">
                    <div className="text-center">
                        <p className="text-sm font-medium text-slate-500">Copilot 已就绪</p>
                        <p className="text-xs text-slate-400 mt-1">请点击上方指令开始任务</p>
                    </div>
                </div>
             )}
             {messages.map((msg) => (
                <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.sender === 'agent' && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 mr-3 flex-shrink-0 flex items-center justify-center text-white shadow-sm mt-1">
                            <Bot size={16} />
                        </div>
                    )}
                    <div className={`max-w-[85%] flex flex-col items-${msg.sender === 'user' ? 'end' : 'start'}`}>
                        {msg.sender !== 'system' ? (
                          <>
                            <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm whitespace-pre-wrap leading-relaxed
                                ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-sm' : 'bg-white text-slate-700 border border-slate-200 rounded-tl-sm'}`}>
                                {renderMessageContent(msg.content, msg.sender)}
                            </div>
                            {msg.card && renderCard(msg.card)}
                          </>
                        ) : (
                          <div className="bg-orange-50 text-orange-700 text-xs px-4 py-2 rounded-full border border-orange-100 flex items-center gap-2 self-center my-4">
                             {msg.content}
                          </div>
                        )}
                        <span className="text-[10px] text-slate-300 mt-1 px-1">{msg.time}</span>
                    </div>
                </div>
             ))}
             {isThinking && (
                 <div className="flex justify-start items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center text-indigo-500 shadow-sm"><Loader2 size={16} className="animate-spin" /></div>
                      <div className="text-xs text-slate-400 font-medium">Copilot 正在思考...</div>
                 </div>
             )}
             <div ref={scrollRef} />
      </div>

      {/* 交互式指令框 */}
      <div className="border-t border-slate-200 bg-white px-5 py-4 pb-6 z-20 relative flex-shrink-0">
            {/* Removed the hint overlay as requested */}

            <AnimatePresence>
                {showContextPicker && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        className="absolute bottom-full left-5 mb-4 w-80 bg-white rounded-2xl shadow-2xl border border-indigo-100 overflow-hidden z-50 ring-1 ring-slate-200"
                    >
                        <div className="bg-white px-4 py-3 border-b border-indigo-50 flex items-center justify-between">
                            <span className="text-sm font-bold text-indigo-900 flex items-center gap-2">
                                <Users size={16} className="text-indigo-600" /> 选择人群包
                            </span>
                            <button onClick={() => setShowContextPicker(false)} className="text-[11px] text-indigo-400 hover:text-indigo-600 transition-colors">Esc 关闭</button>
                        </div>
                        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                            {availableContexts.map(ctx => (
                                <div 
                                    key={ctx.id}
                                    onClick={() => handleSelectContext(ctx)}
                                    className={`group flex items-start gap-3 p-3 rounded-xl hover:bg-indigo-50/50 cursor-pointer transition-all border border-transparent hover:border-indigo-100
                                        ${ctx.type === 'session' ? 'bg-indigo-50/30' : ''}`}
                                >
                                    <div className={`p-2.5 rounded-xl flex-shrink-0 transition-colors
                                        ${ctx.type === 'session' ? 'bg-white text-blue-600 shadow-sm' : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-indigo-600'}`}>
                                        {ctx.type === 'session' ? <MousePointer2 size={18} /> : <History size={18} />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-center mb-0.5">
                                            <span className="text-sm font-bold text-slate-800 truncate group-hover:text-indigo-900">{ctx.label}</span>
                                            <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-sm">{ctx.count}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[10px] text-slate-400">
                                            <span>{ctx.source}</span>
                                            <span className="opacity-30">•</span>
                                            <span>{ctx.time}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
            {activeContext && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-xl p-2.5 text-xs text-indigo-800 mb-3 shadow-sm">
                        <Users size={14} className="text-indigo-600" />
                        <span className="font-semibold whitespace-nowrap">已引用人群包:</span>
                        <span className="bg-white px-2 py-1 rounded-lg border border-indigo-100 shadow-sm font-bold">{activeContext.label}</span>
                        <span className="text-indigo-400 font-medium">({activeContext.count})</span>
                        <button className="ml-auto p-1 hover:bg-indigo-100 rounded-full transition-colors" onClick={() => setActiveContext(null)}><X size={14} /></button>
                    </div>
                </motion.div>
            )}
            </AnimatePresence>
            
            <div className="relative group">
                <textarea 
                  ref={textareaRef}
                  value={inputValue}
                  onChange={handleInputChange}
                  disabled={!!scenario}
                  className={`w-full h-24 p-4 pr-14 pb-12 rounded-2xl border outline-none text-sm resize-none transition-all
                    ${activeContext ? 'border-indigo-400 ring-4 ring-indigo-50 bg-white shadow-lg' : 'border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-slate-100 focus:border-indigo-400'}`}
                  placeholder={
                    isManualMode && scenario 
                        ? "请在对话卡片中点击确认以继续..." 
                        : isManualMode 
                            ? "请选择上方快捷指令开始..." 
                            : "演示模式中 (切换至手动模式可交互)..."
                  }
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                ></textarea>
                
                {/* Tools Overlay */}
                <div className="absolute bottom-3 left-3 flex gap-2">
                     <button 
                        onClick={handleTriggerContext}
                        className={`p-1.5 rounded-lg flex items-center gap-1.5 text-xs font-medium transition-colors border shadow-sm
                            ${showContextPicker ? 'bg-indigo-100 text-indigo-700 border-indigo-200' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-indigo-600'}`}
                        title="引用人群包 (#)"
                     >
                         <Hash size={14} />
                         <span className="hidden sm:inline">引用人群</span>
                     </button>
                </div>

                {!scenario && (
                    <button 
                        onClick={handleSendMessage}
                        disabled={(!inputValue.trim() && !activeContext) || isThinking}
                        className={`absolute bottom-3 right-3 p-2 rounded-xl transition-all shadow-md flex items-center gap-2
                            ${(inputValue.trim() || activeContext) && !isThinking ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-90' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                        title="发送"
                    >
                        <ArrowUpCircle size={20} />
                    </button>
                )}
            </div>
        </div>
    </div>
  );
};

export default ChatInterface;
