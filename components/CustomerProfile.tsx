
import React from 'react';
import { SimChat } from '../types';
import { X } from 'lucide-react';

interface CustomerProfileProps {
  chat: SimChat;
  onClose?: () => void;
}

const CustomerProfile: React.FC<CustomerProfileProps> = ({ chat, onClose }) => {
  // Generate a mock date that looks recent/futuristic as per design
  const mockDate = "2026-01-28 14:00:14";

  return (
    <div className="w-full h-full bg-white flex flex-col">
       {/* Header with Close */}
       <div className="flex items-center justify-between border-b border-slate-100 bg-white px-2">
           <div className="flex-1 flex">
               {['客户档案', '客户画像', '客户行为'].map((tab, i) => (
                   <div key={tab} title={`切换至${tab}`} className={`flex-1 text-center py-4 text-xs font-medium cursor-pointer relative ${i === 0 ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}>
                       {tab}
                       {i === 0 && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 mx-4 rounded-t-full"></div>}
                   </div>
               ))}
           </div>
           {onClose && (
               <button onClick={onClose} title="关闭档案" className="p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-full transition-colors mr-1">
                   <X size={16} />
               </button>
           )}
       </div>
       
       {/* Actions */}
       <div className="p-3 grid grid-cols-3 gap-2 border-b border-slate-50 bg-white">
           {['快捷话术', '流转记录', '聊天记录'].map(action => (
               <button key={action} title={`查看${action}`} className="bg-slate-50 hover:bg-slate-100 text-slate-600 py-1.5 rounded-lg text-[10px] transition-all border border-slate-200/60 shadow-sm hover:shadow-md hover:border-indigo-200">
                   {action}
               </button>
           ))}
       </div>

       {/* Cards List */}
       <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f8fafc]">
           <InfoCard label="意向区域" value="江宁" type="fixed" time={mockDate} />
           <InfoCard label="意向价格" value="100以内" type="fixed" time={mockDate} />
           <InfoCard label="用户交易偏好" value="买房" type="fixed" time={mockDate} />
           <InfoCard label="价格敏感度" value="高敏感度 (100以内)" type="dynamic" time={mockDate} />
           <InfoCard label="订阅行为" value="是" type="dynamic" time={mockDate} />
           <InfoCard label="人口信息" value={`姓名: ${chat.name}`} type="dynamic" time={mockDate} />
           
           {/* Dynamic Tags Card */}
           {chat.tags && chat.tags.length > 0 && (
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-indigo-300 transition-all hover:shadow-md cursor-default" title="动态更新的客户标签">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] text-slate-400 font-medium">客户标签</span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full border text-indigo-500 border-indigo-100 bg-indigo-50 font-bold">动态</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {chat.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md border border-slate-200">{tag}</span>
                    ))}
                </div>
                <div className="text-[9px] text-slate-300 font-mono mt-3 text-right">{mockDate}</div>
            </div>
           )}
       </div>
    </div>
  )
}

const InfoCard = ({ label, value, type, time }: { label: string, value: string, type: 'fixed' | 'dynamic', time: string }) => (
    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-indigo-300 hover:shadow-md transition-all cursor-default" title={`${label}: ${value}`}>
        <div className="flex justify-between items-start mb-1.5">
            <span className="text-[10px] text-slate-400 font-medium">{label}</span>
            <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${type === 'fixed' ? 'text-slate-400 border-slate-100 bg-slate-50' : 'text-indigo-500 border-indigo-100 bg-indigo-50'}`}>
                {type === 'fixed' ? '固定' : '动态'}
            </span>
        </div>
        <div className="text-sm font-bold text-slate-800 mb-2">{value}</div>
        <div className="text-[9px] text-slate-300 font-mono text-right">{time}</div>
    </div>
);

export default CustomerProfile;
