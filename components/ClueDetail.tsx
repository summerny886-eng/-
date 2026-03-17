import React, { useState } from 'react';
import { SimClue } from '../types';
import { UserPlus, History, CheckCircle, FileText, MessageSquare, Edit2, Check } from 'lucide-react';

interface ClueDetailProps {
  clue: SimClue | null;
}

const ClueDetail: React.FC<ClueDetailProps> = ({ clue }) => {
  const [activeTab, setActiveTab] = useState<'flow' | 'feedback' | 'judgment'>('flow');
  const [isEditingRemark, setIsEditingRemark] = useState(false);
  const [remarkValue, setRemarkValue] = useState('');
  
  const [isAddingJudgment, setIsAddingJudgment] = useState(false);
  const [judgmentStatus, setJudgmentStatus] = useState<'留资' | '带看' | '成交'>('留资');
  const [judgmentRemark, setJudgmentRemark] = useState('');

  if (!clue) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-[#f8fafc]">
        <FileText size={48} className="mb-4 text-slate-300" />
        <p>请在左侧选择一个线索以查看详情</p>
      </div>
    );
  }

  const handleEditRemark = () => {
    setRemarkValue(clue.clueRemark || '');
    setIsEditingRemark(true);
  };

  const handleSaveRemark = () => {
    // In a real app, this would update the backend
    clue.clueRemark = remarkValue;
    setIsEditingRemark(false);
  };

  const handleSaveJudgment = () => {
    if (!clue.judgmentRecords) {
      clue.judgmentRecords = [];
    }
    const newRecord = {
      id: `j${Date.now()}`,
      status: judgmentStatus,
      operator: '当前运营',
      time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      remark: judgmentRemark
    };
    clue.judgmentRecords.unshift(newRecord);
    setIsAddingJudgment(false);
    setJudgmentRemark('');
    setJudgmentStatus('留资');
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden h-full">
      {/* Top: Clue Information */}
      <div className="p-5 border-b border-slate-100 bg-gradient-to-br from-indigo-50/50 to-white flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded bg-indigo-600 text-white text-[11px] font-bold shadow-sm">
              {clue.id}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${
              clue.status === 'active' ? 'bg-green-50 text-green-600 border-green-200' : 
              clue.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
              'bg-slate-50 text-slate-500 border-slate-200'
            }`}>
              {clue.status === 'active' ? '生效中' : clue.status === 'pending' ? '待分配' : '已失效'}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs mb-4">
          <div className="flex items-center min-w-0">
            <span className="text-slate-500 shrink-0 w-20">业务类型：</span>
            <span className="text-slate-800 font-medium truncate">{clue.businessType || '-'}</span>
          </div>
          <div className="flex items-center min-w-0">
            <span className="text-slate-500 shrink-0 w-20">承接小B：</span>
            <span className="text-slate-800 font-medium truncate">{clue.lastAssignee || '-'}</span>
          </div>
          <div className="flex items-center min-w-0">
            <span className="text-slate-500 shrink-0 w-20">跟进状态：</span>
            <span className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${clue.agentFollowUpStatus === '已跟进' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-slate-50 text-slate-500 border border-slate-100'}`}>
              {clue.agentFollowUpStatus || '-'}
            </span>
          </div>
          <div className="flex items-center min-w-0">
            <span className="text-slate-500 shrink-0 w-20">反馈状态：</span>
            <span className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${clue.agentFeedbackStatus === '已标记' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-slate-50 text-slate-500 border border-slate-100'}`}>
              {clue.agentFeedbackStatus || '-'}
            </span>
          </div>
          <div className="flex items-center min-w-0">
            <span className="text-slate-500 shrink-0 w-20">判客状态：</span>
            <span className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${clue.platformJudgmentStatus === '已判客' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-slate-50 text-slate-500 border border-slate-100'}`}>
              {clue.platformJudgmentStatus || '-'}
            </span>
          </div>
          <div className="flex items-center min-w-0">
            <span className="text-slate-500 shrink-0 w-20">机器判客：</span>
            <span className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${clue.machineJudgmentResult === '有效' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
              {clue.machineJudgmentResult || '-'}
            </span>
          </div>
        </div>

        <div className="flex items-start">
          <span className="text-slate-500 w-20 text-xs shrink-0 pt-0.5">线索备注：</span>
          <div className="flex-1">
            {isEditingRemark ? (
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  maxLength={50}
                  value={remarkValue}
                  onChange={(e) => setRemarkValue(e.target.value)}
                  className="flex-1 border border-indigo-300 rounded px-2 py-0.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  placeholder="最多50字"
                />
                <button onClick={handleSaveRemark} className="text-indigo-600 hover:text-indigo-700" title="保存">
                  <Check size={14} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 group min-h-[20px]">
                <span className="text-slate-800 text-xs leading-relaxed">{clue.clueRemark || '暂无备注'}</span>
                <button onClick={handleEditRemark} className="text-slate-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" title="编辑备注">
                  <Edit2 size={12} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 px-6 flex-shrink-0">
        <button 
          onClick={() => setActiveTab('flow')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'flow' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          流转记录
        </button>
        <button 
          onClick={() => setActiveTab('feedback')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'feedback' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          反馈记录
        </button>
        <button 
          onClick={() => setActiveTab('judgment')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'judgment' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          判客记录
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
        <div className="pb-8"> {/* Extra padding at bottom for better scrolling experience */}
          {activeTab === 'flow' && (
          <div className="relative pl-4 border-l-2 border-slate-200 space-y-6">
            {(clue.flowRecords || []).map((record) => (
              <div key={record.id} className="relative">
                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-indigo-400"></div>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-bold text-slate-800">{record.state}</span>
                  <span className="text-xs text-slate-400">{record.time}</span>
                </div>
                {record.state === '分配' && (
                  <div className="text-xs text-slate-600 mt-1">
                    分配人: {record.assigner} <span className="mx-2 text-slate-300">|</span> 承接人: {record.assignee}
                  </div>
                )}
                {record.state === '失效' && (
                  <div className="text-xs text-slate-600 mt-1">
                    {record.operator ? `操作人: ${record.operator}` : `原因: ${record.reason}`}
                  </div>
                )}
              </div>
            ))}
            {(!clue.flowRecords || clue.flowRecords.length === 0) && (
              <p className="text-sm text-slate-400 italic">暂无流转记录</p>
            )}
          </div>
        )}

        {activeTab === 'feedback' && (
          <div className="space-y-4">
            {[...(clue.feedbackRecords || [])].reverse().map((record) => (
              <div key={record.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-center mb-3 border-b border-slate-100 pb-2">
                  <span className="text-sm font-bold text-slate-800">{record.agentName}</span>
                  <span className="text-xs text-slate-400">{record.time}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">是否留资</span>
                    <span className={`text-sm font-medium ${record.hasLeftInfo ? 'text-green-600' : 'text-slate-700'}`}>{record.hasLeftInfo ? '是' : '否'}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">是否带看</span>
                    <span className={`text-sm font-medium ${record.hasViewed ? 'text-green-600' : 'text-slate-700'}`}>{record.hasViewed ? '是' : '否'}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">是否成交</span>
                    <span className={`text-sm font-medium ${record.hasDealed ? 'text-green-600' : 'text-slate-700'}`}>{record.hasDealed ? '是' : '否'}</span>
                  </div>
                </div>
                {record.remark && (
                  <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    备注: {record.remark}
                  </div>
                )}
              </div>
            ))}
            {(!clue.feedbackRecords || clue.feedbackRecords.length === 0) && (
              <p className="text-sm text-slate-400 italic text-center py-4">暂无反馈记录</p>
            )}
          </div>
        )}

        {activeTab === 'judgment' && (
          <div className="flex flex-col h-full">
            <div className="flex-1 space-y-4 mb-6">
              {[...(clue.judgmentRecords || [])].reverse().map((record) => (
                <div key={record.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{record.status}</span>
                    <span className="text-xs text-slate-400">{record.time}</span>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">操作人: {record.operator}</div>
                  {record.remark && (
                    <div className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      {record.remark}
                    </div>
                  )}
                </div>
              ))}
              {(!clue.judgmentRecords || clue.judgmentRecords.length === 0) && (
                <p className="text-sm text-slate-400 italic text-center py-4">暂无判客记录</p>
              )}
            </div>
            
            <div className="mt-auto pt-4 border-t border-slate-200">
              {isAddingJudgment ? (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <h4 className="text-sm font-bold text-slate-800 mb-3">新增判客记录</h4>
                  <div className="mb-3">
                    <label className="block text-xs text-slate-500 mb-1">判客状态</label>
                    <div className="flex gap-2">
                      {['留资', '带看', '成交'].map(status => (
                        <button
                          key={status}
                          onClick={() => setJudgmentStatus(status as any)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${judgmentStatus === status ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-xs text-slate-500 mb-1">判客备注</label>
                    <textarea
                      value={judgmentRemark}
                      onChange={(e) => setJudgmentRemark(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 resize-none h-20"
                      placeholder="请输入判客备注..."
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button 
                      onClick={() => setIsAddingJudgment(false)}
                      className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      onClick={handleSaveJudgment}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
                    >
                      保存
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setIsAddingJudgment(true)}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle size={16} />
                  平台判客
                </button>
              )}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default ClueDetail;
