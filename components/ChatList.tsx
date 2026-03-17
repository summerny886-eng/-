
import React from 'react';
import { SimChat } from '../types';
import { Search, Plus, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatListProps {
  chats: SimChat[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  title?: string;
}

const ChatList: React.FC<ChatListProps> = ({ chats, activeChatId, onSelectChat, title = '全部会话' }) => {
  const [searchType, setSearchType] = React.useState('name');
  const [city, setCity] = React.useState('全国');
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  // Sort chats by lastTime
  const sortedChats = [...chats].sort((a, b) => {
      if (a.lastTime === '刚刚') return -1;
      if (b.lastTime === '刚刚') return 1;
      return 0; 
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header with Filters */}
      <div className="p-4 border-b border-slate-100 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-800">{title}</h3>
          <button 
            onClick={handleRefresh}
            className={`p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-indigo-600 transition-all ${isRefreshing ? 'animate-spin text-indigo-600' : ''}`}
            title="刷新列表"
          >
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="space-y-3">
          {/* Search Row */}
          <div className="flex border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-300 transition-all">
            <div className="relative">
              <select 
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="bg-white border-r border-slate-200 pl-3 pr-8 py-2 text-xs text-slate-600 outline-none cursor-pointer hover:bg-slate-50 transition-colors appearance-none min-w-[90px]"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2394a3b8\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '10px' }}
              >
                <option value="name">客户名称</option>
                <option value="phone">手机号码</option>
                <option value="id">788ID</option>
              </select>
            </div>
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder={`搜索${searchType === 'name' ? '客户名称' : searchType === 'phone' ? '手机号码' : '788ID'}`}
                className="w-full pl-3 pr-10 py-2 text-xs text-slate-600 outline-none"
              />
              <div className="absolute right-8 top-2 bottom-2 w-px bg-slate-100"></div>
              <Search size={14} className="absolute right-3 top-2.5 text-blue-500" />
            </div>
          </div>

          {/* City Row */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-600 w-10">城市</span>
            <select 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-600 outline-none cursor-pointer hover:border-slate-300 transition-colors appearance-none"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2394a3b8\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', backgroundSize: '12px' }}
            >
              <option value="全国">全国</option>
              <option value="南京">南京</option>
              <option value="无锡">无锡</option>
              <option value="苏州">苏州</option>
              <option value="常州">常州</option>
            </select>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-2 py-2 bg-[#f7f9fc]">
          <AnimatePresence>
          {sortedChats.map(chat => (
              <motion.div 
                layout
                key={chat.id} 
                onClick={() => onSelectChat(chat.id)}
                className={`flex items-start gap-3 px-3 py-3 mb-1 cursor-pointer transition-all rounded-xl relative group border border-transparent
                    ${activeChatId === chat.id 
                        ? 'bg-white shadow-sm border-slate-100' 
                        : 'hover:bg-white/60 hover:shadow-sm'}`}
                title={`进入与 ${chat.name} 的对话`}
              >
                  <div className="relative flex-shrink-0 pt-0.5">
                      <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover bg-slate-100 border border-slate-100" />
                      {chat.unread > 0 && (
                          <div className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[9px] min-w-[14px] h-[14px] flex items-center justify-center rounded-full px-0.5 border-2 border-white shadow-sm">
                              {chat.unread}
                          </div>
                      )}
                  </div>
                  <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-0.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <h4 className={`text-sm font-bold truncate ${activeChatId === chat.id ? 'text-slate-900' : 'text-slate-700'}`}>{chat.name}</h4>
                            {chat.hasConflict && (
                              <span className="flex-shrink-0 px-1 py-0.5 bg-red-50 text-red-500 text-[10px] font-bold rounded border border-red-100 leading-none">
                                冲突
                              </span>
                            )}
                          </div>
                          <span className={`text-[10px] font-medium ${chat.lastTime === '刚刚' ? 'text-indigo-600' : 'text-slate-400'}`}>{chat.lastTime}</span>
                      </div>
                      <p className={`text-xs truncate leading-relaxed ${activeChatId === chat.id ? 'text-slate-600' : 'text-slate-400 group-hover:text-slate-500'}`}>{chat.lastMessage}</p>
                  </div>
              </motion.div>
          ))}
          </AnimatePresence>
      </div>
    </div>
  );
};

export default ChatList;
