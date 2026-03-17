
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChatMessage, ScenarioType, SimChat, SimMessage, SimClue } from './types';
import { SCENARIOS } from './constants';
import ProcessFlow from './components/ProcessFlow';
import ChatInterface from './components/ChatInterface';
import ChatList from './components/ChatList';
import TaskList from './components/TaskList';
import ClueList from './components/ClueList';
import ClueDetail from './components/ClueDetail';
import SimulatedChatWindow from './components/SimulatedChatWindow';
import StatusSidebar, { STATUS_OPTIONS } from './components/StatusSidebar';
import { RotateCcw, MessageSquare, Bot, LayoutDashboard, Settings, Contact, ChevronLeft, ChevronRight, User, Users, Zap, ClipboardList, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Initial Data for IM
const INITIAL_CHATS: SimChat[] = [
    {
        id: 'c1',
        type: 'private',
        name: '陈先生',
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        lastMessage: '发我看看',
        lastTime: '14:05',
        unread: 0,
        tags: ['刚需', '雨花'],
        messages: [
            // Non-clue
            { id: 'm0-1', sender: 'me', name: 'AI助手', avatar: 'https://ui-avatars.com/api/?name=AI&background=6366f1&color=fff', content: '您好，我是您的智能买房助手。请问您想了解哪个区域的房源？', time: '09:50', type: 'text', isAI: true },
            { id: 'm0-2', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '我想看看南京的房子。', time: '09:55', type: 'text' },
            { id: 'm0-3', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '陈先生您好，我是您的专属房产顾问，很高兴为您服务。', time: '10:00', type: 'text' },
            { id: 'm0-4', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '你好，最近南京的房价走势怎么样？', time: '10:05', type: 'text' },
            { id: 'm0-5', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '目前南京整体市场比较平稳，部分区域有小幅回调，是刚需上车的好时机。您主要关注哪个区域呢？', time: '10:06', type: 'text' },
            
            // Clue 1
            { id: 'm1-1', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '雨花台区那边有合适的吗？', time: '13:00', type: 'text', clueId: 'CLUE-1001' },
            { id: 'm1-2', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '雨花这边有几个新盘不错，比如XX府，目前有特价房活动。', time: '13:05', type: 'text', clueId: 'CLUE-1001' },
            { id: 'm1-3', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '大概什么价位？', time: '13:08', type: 'text', clueId: 'CLUE-1001' },
            { id: 'm1', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '陈先生，最近雨花这边的特价房您有看吗？单价在3.5万左右。', time: '13:10', type: 'text', clueId: 'CLUE-1001' },
            { id: 'm2', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '暂不需要，谢谢。超预算了。', time: '13:12', type: 'text', clueId: 'CLUE-1001' },
            
            // Non-clue
            { id: 'm2-1', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '你们公司在建邺有门店吗？', time: '13:30', type: 'text' },
            { id: 'm2-2', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '有的，我们在建邺区有5家直营门店，随时可以为您提供线下服务。', time: '13:32', type: 'text' },
            
            // Clue 2
            { id: 'm3-1', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '那建邺区有没有总价500万以内的三居室？', time: '13:40', type: 'text', clueId: 'CLUE-1002' },
            { id: 'm3-2', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '500万以内在建邺区选择面还可以，主要集中在油坊桥或者奥体周边的一些老小区。您对房龄有要求吗？', time: '13:42', type: 'text', clueId: 'CLUE-1002' },
            { id: 'm3-3', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '最好是10年以内的。', time: '13:45', type: 'text', clueId: 'CLUE-1002' },
            { id: 'm3-4', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '好的，我帮您留意一下，有合适的房源马上推给您。', time: '13:46', type: 'text', clueId: 'CLUE-1002' },
            
            // Non-clue
            { id: 'm4-1', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '对了，最近贷款利率降了吗？', time: '13:50', type: 'text' },
            { id: 'm4-2', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '是的，首套房商贷利率目前最低可以做到3.9%了，非常划算。', time: '13:52', type: 'text' },
            
            // Clue 3
            { id: 'm3', sender: 'me', name: '房产顾问B', avatar: 'https://ui-avatars.com/api/?name=Agent+B&background=10B981&color=fff', content: '陈先生，您之前关注的建邺区有新盘上了，单价很合适。', time: '14:00', type: 'text', clueId: 'CLUE-1003' },
            { id: 'm4', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '发我看看', time: '14:05', type: 'text', clueId: 'CLUE-1003' },
            { id: 'm5-1', sender: 'me', name: '房产顾问B', avatar: 'https://ui-avatars.com/api/?name=Agent+B&background=10B981&color=fff', content: '【户型图.jpg】这是98平的三房，得房率很高。', time: '14:06', type: 'text', clueId: 'CLUE-1003' },
            { id: 'm5-2', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '看起来不错，周末有空去看看。', time: '14:10', type: 'text', clueId: 'CLUE-1003' },
            { id: 'm5-3', sender: 'me', name: '房产顾问B', avatar: 'https://ui-avatars.com/api/?name=Agent+B&background=10B981&color=fff', content: '好的，我帮您预约周末的看房名额。', time: '14:12', type: 'text', clueId: 'CLUE-1003' },
            
            // Clue 4
            { id: 'm6-1', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '顺便问下，鼓楼区有没有带好学区的老破小？预算300万。', time: '14:30', type: 'text', clueId: 'CLUE-1004' },
            { id: 'm6-2', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '300万在鼓楼区可以买到拉小、力小本部的一些单室套或者小两房。您是为了孩子上学挂靠户口吗？', time: '14:32', type: 'text', clueId: 'CLUE-1004' },
            { id: 'm6-3', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '是的，主要为了学区。', time: '14:35', type: 'text', clueId: 'CLUE-1004' },
            { id: 'm6-4', sender: 'me', name: '房产顾问A', avatar: 'https://ui-avatars.com/api/?name=Agent+A&background=0D8ABC&color=fff', content: '那我给您整理几套性价比高的学区房，稍后发给您。', time: '14:36', type: 'text', clueId: 'CLUE-1004' },
            { id: 'm6-5', sender: 'other', name: '陈先生', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '好的，麻烦了。', time: '14:40', type: 'text', clueId: 'CLUE-1004' }
        ]
    },
    {
        id: 'c4',
        type: 'private',
        name: '王总',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        lastMessage: '这套别墅周末可以看吗？',
        lastTime: '12:30',
        unread: 1,
        tags: ['高净值', '别墅'],
        hasConflict: true,
        messages: [
            { id: 'm4-1', sender: 'other', name: '王总', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', content: '这套别墅周末可以看吗？', time: '12:30', type: 'text' }
        ]
    },
    {
        id: 'c5',
        type: 'private',
        name: '刘女士',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        lastMessage: '好的，我考虑一下',
        lastTime: '昨天',
        unread: 0,
        tags: ['改善', '建邺'],
        messages: []
    },
    {
        id: 'c6',
        type: 'private',
        name: '张经理 (渠道)',
        avatar: 'https://ui-avatars.com/api/?name=Zhang&background=7c3aed&color=fff',
        lastMessage: '下周的带看安排发我一份',
        lastTime: '昨天',
        unread: 0,
        tags: ['同事'],
        messages: []
    },
    {
        id: 'c2',
        type: 'group',
        name: '河西中部置换交流群',
        avatar: 'https://ui-avatars.com/api/?name=HeXi&background=random',
        lastMessage: '张姐：那套140平的还在吗？',
        lastTime: '10:45',
        unread: 2,
        tags: ['改善', '学区'],
        messages: [
            { id: 'm3', sender: 'other', name: '张姐', avatar: 'https://ui-avatars.com/api/?name=Zhang&background=random', content: '那套140平的还在吗？', time: '10:45', type: 'text' }
        ]
    },
    {
        id: 'c3',
        type: 'group',
        name: '南京名校家长互助会',
        avatar: 'https://ui-avatars.com/api/?name=School&background=random',
        lastMessage: '管理员：请大家注意群规',
        lastTime: '昨天',
        unread: 0,
        tags: ['学区', '焦虑'],
        messages: []
    },
    {
        id: 'c7',
        type: 'group',
        name: '城南中心买房群',
        avatar: 'https://ui-avatars.com/api/?name=South&background=random',
        lastMessage: '李哥：那边首付几成？',
        lastTime: '09:12',
        unread: 5,
        tags: ['刚需', '投资'],
        messages: []
    },
    {
        id: 'c8',
        type: 'group',
        name: '燕子矶生活圈',
        avatar: 'https://ui-avatars.com/api/?name=Yan&background=random',
        lastMessage: '二手房最近挂牌量激增啊',
        lastTime: '周一',
        unread: 0,
        tags: ['业主'],
        messages: []
    }
];

interface TaskData {
    id: string;
    type: ScenarioType;
    title: string;
    desc: string;
    icon: any;
    color: string;
    bg: string;
}

// Task Templates (For Quick Tasks Menu)
const TASK_TEMPLATES: TaskData[] = [
    {
      id: 't1',
      type: ScenarioType.B_SIDE_CAMPAIGN_PRIVATE,
      title: '刚需捡漏召回',
      desc: '私域低价推送 (默认私聊)',
      icon: User,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      id: 't2',
      type: ScenarioType.B_SIDE_CAMPAIGN_GROUP,
      title: '学区置换运营',
      desc: '社群深度营销 (默认群聊)',
      icon: Users,
      color: 'text-indigo-600',
      bg: 'bg-indigo-100'
    }
];

// Initial History Records (Mock Data for Demo Start)
const INITIAL_HISTORY: TaskData[] = [
    {
      id: 'h1',
      type: ScenarioType.B_SIDE_CAMPAIGN_PRIVATE,
      title: '刚需捡漏召回',
      desc: '执行记录 · 昨天 14:20',
      icon: User,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      id: 'h2',
      type: ScenarioType.B_SIDE_CAMPAIGN_GROUP,
      title: '学区置换运营',
      desc: '执行记录 · 昨天 10:05',
      icon: Users,
      color: 'text-indigo-600',
      bg: 'bg-indigo-100'
    }
];

// Mock Initial Data for Clues
const INITIAL_CLUES: SimClue[] = [
    {
        id: 'CLUE-1001',
        userId: 'c1',
        userName: '陈先生',
        userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        status: 'closed', // 已失效
        boundAgents: ['房产顾问A'],
        source: '工作流通知',
        createdAt: '2024-05-20 10:00',
        records: [],
        agentMarkers: ['雨花区', '预算300万'],
        operationJudgment: '客户对雨花核心区房源意向降低。',
        messages: [],
        businessType: '新房',
        lastAssignee: '房产顾问A',
        agentFollowUpStatus: '已跟进',
        agentFeedbackStatus: '已标记',
        platformJudgmentStatus: '已判客',
        machineJudgmentResult: '无效',
        clueRemark: '客户觉得价格偏高，暂无意向',
        flowRecords: [
            { id: 'f1', state: '生成', time: '2024-05-20 10:00' },
            { id: 'f2', state: '分配', time: '2024-05-20 10:05', assigner: '系统', assignee: '房产顾问A' },
            { id: 'f3', state: '分配', time: '2024-05-21 09:00', assigner: '运营人员', assignee: '房产顾问B' },
            { id: 'f4', state: '失效', time: '2024-05-21 13:15', operator: '张三' }
        ],
        feedbackRecords: [
            { id: 'fb1', agentName: '房产顾问A', time: '2024-05-21 13:10', hasLeftInfo: false, hasViewed: false, hasDealed: false, remark: '客户觉得超预算了' },
            { id: 'fb2', agentName: '房产顾问B', time: '2024-05-21 15:30', hasLeftInfo: true, hasViewed: false, hasDealed: false, remark: '客户想看雨花区更小户型的二手房' },
            { id: 'fb3', agentName: '房产顾问B', time: '2024-05-22 10:20', hasLeftInfo: true, hasViewed: true, hasDealed: false, remark: '带看了两套，客户还在犹豫' },
            { id: 'fb4', agentName: '房产顾问B', time: '2024-05-23 16:45', hasLeftInfo: true, hasViewed: true, hasDealed: false, remark: '客户最终决定暂不购买' }
        ],
        judgmentRecords: [
            { id: 'j1', status: '留资', operator: '运营人员', time: '2024-05-21 14:00', remark: '无效线索，客户预算不足' },
            { id: 'j2', status: '留资', operator: '系统', time: '2024-05-23 11:00', remark: '自动判定为无效' },
            { id: 'j3', status: '带看', operator: '运营A', time: '2024-05-23 14:00', remark: '确认带看记录，但未成交' },
            { id: 'j4', status: '留资', operator: '运营B', time: '2024-05-24 09:30', remark: '归档处理' }
        ]
    },
    {
        id: 'CLUE-1004',
        userId: 'c1',
        userName: '陈先生',
        userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        status: 'pending',
        boundAgents: ['房产顾问A'],
        source: '工作流通知',
        createdAt: '今天 14:30',
        records: [],
        agentMarkers: ['鼓楼区', '学区房'],
        operationJudgment: '客户对鼓楼学区房有强烈需求。',
        messages: [],
        businessType: '二手房',
        lastAssignee: '房产顾问A',
        agentFollowUpStatus: '待跟进',
        agentFeedbackStatus: '待标记',
        platformJudgmentStatus: '未判客',
        machineJudgmentResult: '有效',
        clueRemark: '学区房挂靠户口需求',
        flowRecords: [
            { id: 'f1', state: '生成', time: '今天 14:30' },
            { id: 'f2', state: '分配', time: '今天 14:32', assigner: '系统', assignee: '房产顾问A' }
        ],
        feedbackRecords: [],
        judgmentRecords: []
    },
    {
        id: 'CLUE-1003',
        userId: 'c1',
        userName: '陈先生',
        userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        status: 'active',
        boundAgents: ['房产顾问B'],
        source: '手动分配',
        createdAt: '今天 13:50',
        records: [],
        agentMarkers: ['建邺区', '改善'],
        operationJudgment: '客户对建邺区新盘有兴趣，建议顾问B重点跟进。',
        messages: [],
        businessType: '新房',
        lastAssignee: '房产顾问B',
        agentFollowUpStatus: '待跟进',
        agentFeedbackStatus: '待标记',
        platformJudgmentStatus: '未判客',
        machineJudgmentResult: '有效',
        clueRemark: '建邺区新盘意向客户',
        flowRecords: [
            { id: 'f1', state: '生成', time: '今天 13:50' },
            { id: 'f2', state: '分配', time: '今天 13:55', assigner: '运营人员', assignee: '房产顾问B' },
            { id: 'f3', state: '分配', time: '今天 14:00', assigner: '运营人员', assignee: '房产顾问C' },
            { id: 'f4', state: '分配', time: '今天 14:05', assigner: '运营人员', assignee: '房产顾问D' },
            { id: 'f5', state: '分配', time: '今天 14:10', assigner: '运营人员', assignee: '房产顾问E' }
        ],
        feedbackRecords: [
            { id: 'fb1', agentName: '房产顾问B', time: '今天 14:15', hasLeftInfo: true, hasViewed: false, hasDealed: false, remark: '客户咨询了户型图' },
            { id: 'fb2', agentName: '房产顾问B', time: '今天 14:20', hasLeftInfo: true, hasViewed: true, hasDealed: false, remark: '客户预约了周末看房' },
            { id: 'fb3', agentName: '房产顾问B', time: '今天 14:25', hasLeftInfo: true, hasViewed: true, hasDealed: true, remark: '客户已下定' }
        ],
        judgmentRecords: [
            { id: 'j1', status: '留资', operator: '运营A', time: '今天 14:30', remark: '初步判定有效' },
            { id: 'j2', status: '带看', operator: '运营B', time: '今天 14:35', remark: '确认带看记录' },
            { id: 'j3', status: '成交', operator: '运营C', time: '今天 14:40', remark: '确认成交' }
        ]
    },
    {
        id: 'CLUE-1002',
        userId: 'c4',
        userName: '王总',
        userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        status: 'active', // 生效中
        boundAgents: ['房产顾问C'],
        source: '手动分配',
        createdAt: '昨天',
        records: [],
        agentMarkers: ['高净值', '别墅', '全款'],
        operationJudgment: '客户资金实力雄厚，对居住品质要求极高，建议推荐千万级以上独栋别墅。',
        messages: [],
        businessType: '二手房',
        lastAssignee: '房产顾问C',
        agentFollowUpStatus: '已跟进',
        agentFeedbackStatus: '待标记',
        platformJudgmentStatus: '未判客',
        machineJudgmentResult: '有效',
        clueRemark: '高净值客户，看中别墅',
        flowRecords: [
            { id: 'f1', state: '生成', time: '昨天 11:00' },
            { id: 'f2', state: '分配', time: '昨天 11:05', assigner: '运营人员', assignee: '房产顾问C' },
            { id: 'f3', state: '分配', time: '昨天 14:00', assigner: '运营人员', assignee: '房产顾问A' },
            { id: 'f4', state: '分配', time: '昨天 16:00', assigner: '运营人员', assignee: '房产顾问B' }
        ],
        feedbackRecords: [
            { id: 'fb1', agentName: '房产顾问C', time: '昨天 15:30', hasLeftInfo: true, hasViewed: false, hasDealed: false, remark: '已加微信，周末安排带看' },
            { id: 'fb2', agentName: '房产顾问A', time: '昨天 17:00', hasLeftInfo: true, hasViewed: false, hasDealed: false, remark: '客户咨询了物业费情况' }
        ],
        judgmentRecords: []
    }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'private' | 'group' | 'tasks' | 'clues'>('private'); 
  const [activeScenario, setActiveScenario] = useState<ScenarioType | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  
  // Task History State
  const [taskHistory, setTaskHistory] = useState<TaskData[]>(INITIAL_HISTORY);

  // Clues State
  const [simClues, setSimClues] = useState<SimClue[]>(INITIAL_CLUES);
  const [activeClueId, setActiveClueId] = useState<string | null>(null);

  const [activeStatusFilter, setActiveStatusFilter] = useState<string>('all');
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(true);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  const handleSetCopilotOpen = (open: boolean) => {
    setIsCopilotOpen(open);
    if (open) setIsProfileOpen(false);
  };

  const handleSetProfileOpen = (open: boolean) => {
    setIsProfileOpen(open);
    if (open) setIsCopilotOpen(false);
  };

  // Reset status filter when tab changes
  useEffect(() => {
      setActiveStatusFilter('all');
      setActiveChatId(null);
      setActiveClueId(null);
  }, [activeTab]);

  // Requirement 2: Default to Manual Mode
  const [isManualMode, setIsManualMode] = useState(true);
  
  // Simulated IM State
  const [simChats, setSimChats] = useState<SimChat[]>(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState<string | null>('c1');
  const [openedChatIds, setOpenedChatIds] = useState<string[]>(['c1']);

  const handleSelectChat = (id: string) => {
    setActiveChatId(id);
    setActiveClueId(null);
    if (!openedChatIds.includes(id)) {
      setOpenedChatIds(prev => [...prev, id]);
    }
  };

  const handleCloseChat = (id: string) => {
    const newOpened = openedChatIds.filter(chatId => chatId !== id);
    setOpenedChatIds(newOpened);
    if (activeChatId === id) {
      setActiveChatId(newOpened.length > 0 ? newOpened[newOpened.length - 1] : null);
    }
  };

  // Timer Ref for cleanup
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Controller - View Task Record (Does NOT run scenario, just loads history)
  const viewTaskRecord = (type: ScenarioType) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActiveScenario(type);
    setCurrentStepIndex(SCENARIOS[type].length); // Mark as completed instantly
    
    // 1. Restore Copilot Messages (Static History)
    const historyMsgs = SCENARIOS[type]
        .filter(s => s.chatMessage)
        .map((s, i) => ({
            id: `hist-${type}-${i}`,
            time: '14:25',
            ...s.chatMessage!
        }));
    setMessages(historyMsgs);

    // 2. Restore Sim Chat State (Static History)
    let restoredChats = [...INITIAL_CHATS];

    if (type === ScenarioType.B_SIDE_CAMPAIGN_PRIVATE) {
        const privateTextMsg: SimMessage = {
              id: 'restored-m1-text',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '【本周捡漏王】🔥 业主急需资金周转，低于小区均价 4000/平！\n\n📍雨花核心区·精装三房\n⏰ 限时 48 小时，手慢无！\n\n👇 真实房源，随时看房',
              time: '昨天',
              type: 'text'
        };
        const privateCardMsg: SimMessage = {
              id: 'restored-m1-card',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '急售！万科·星雨华府 89平 精装三房 满二唯一',
              image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              time: '昨天',
              type: 'card'
        };
        restoredChats = restoredChats.map(c => c.id === 'c1' ? {
             ...c,
             lastMessage: '[房源卡片] 急售！万科·星雨华府...',
             lastTime: '昨天',
             messages: [...c.messages, privateTextMsg, privateCardMsg]
        } : c);

        setActiveChatId('c1');
    } else if (type === ScenarioType.B_SIDE_CAMPAIGN_GROUP) {
        const groupTextMsg: SimMessage = {
            id: 'restored-g1-text',
            sender: 'me',
            name: '房产顾问',
            avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
            content: '【深度研判】既要名校学区，又要居住品质，河西板块还有哪些“双全”选择？\n\n我们将近3年河西板块的成交数据进行了深度复盘，整理出这份《2024河西学区品质置换指南》。点击大图查看详情👇',
            time: '昨天',
            type: 'text'
        };
        const groupCardMsg: SimMessage = {
              id: 'restored-g1-card',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '2024版：河西“学区+品质”双优选房指南 (独家研报)',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              time: '昨天',
              type: 'card'
          };
          const groupQ: SimMessage = {
                id: 'restored-q1',
                sender: 'other',
                name: '家长A',
                avatar: 'https://ui-avatars.com/api/?name=Parent&background=random',
                content: '@房产顾问 这份研报里的成交数据是哪个渠道的？保真吗？',
                time: '昨天',
                type: 'text'
          };
          const groupA: SimMessage = {
                id: 'restored-a1',
                sender: 'me',
                name: '房产顾问 (AI助理)',
                avatar: 'https://ui-avatars.com/api/?name=AI&background=6366f1&color=fff',
                content: '您好，研报数据均来源于365淘房研究院对接的房产局备案系统，真实有效。我们筛选了近3年河西中部成交的458套房源进行分析。',
                time: '昨天',
                type: 'text'
          };

          restoredChats = restoredChats.map(c => c.id === 'c3' ? {
               ...c,
               lastMessage: '房产顾问 (AI助理): 您好，研报数据均来源于...',
               lastTime: '昨天',
               messages: [...c.messages, groupTextMsg, groupCardMsg, groupQ, groupA],
               unread: 0
          } : c);

        setActiveChatId('c3');
    }

    setSimChats(restoredChats);
  };

  const startScenario = (type: ScenarioType) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActiveScenario(type);
    setCurrentStepIndex(0);
    setMessages([]); // Clear Copilot messages on new task
    
    // Add to Task History (Dynamic)
    const template = TASK_TEMPLATES.find(t => t.type === type);
    if (template) {
        const newHistoryItem = {
            ...template,
            id: `run-${Date.now()}`,
            desc: '执行记录 · 刚刚'
        };
        setTaskHistory(prev => [newHistoryItem, ...prev]);
    }
    
    // Requirement 3: Context Switch based on Task
    if (type === ScenarioType.B_SIDE_CAMPAIGN_PRIVATE) {
        // 刚需捡漏 -> 切到私聊
        setActiveTab('private');
        setActiveChatId('c1');
    } else if (type === ScenarioType.B_SIDE_CAMPAIGN_GROUP) {
        // 学区置换 -> 切到群聊
        setActiveTab('group');
        setActiveChatId('c2');
    } else {
        // Others (Default to private or keep current)
        setActiveTab('private');
    }
    
    // Reset Sim Chats slightly (reload initial state but keep structure)
    setSimChats(INITIAL_CHATS);
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActiveScenario(null);
    setCurrentStepIndex(-1);
    setMessages([]);
    setSimChats(INITIAL_CHATS);
    setTaskHistory([]); // Clear previous task records
    setActiveTab('private'); // Return to private list on reset
  };

  const processStep = useCallback(() => {
    if (!activeScenario) return;
    
    const steps = SCENARIOS[activeScenario];
    if (currentStepIndex >= steps.length) return;

    const step = steps[currentStepIndex];

    // 1. Add Copilot Message
    if (step.chatMessage) {
      setMessages(prev => [...prev, {
        id: Math.random().toString(36).substr(2, 9),
        time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
        ...step.chatMessage!
      }]);
    }

    // 2. TRIGGER SIMULATED CHAT UPDATES
    // Updated condition to be more specific, preventing double triggering when logs contain both "Send" and "Complete"
    if (step.activeNode === 'S3A' && step.log?.message.includes('Sending')) {
        handleSimulatedSend();
    }
    if (step.activeNode === 'S3A' && step.log?.message.includes('Group Push Complete')) {
        handleGroupPushComplete();
    }
    if (step.activeNode === 'S3B' && step.log?.message.includes('Bot Auto-Reply')) {
        handleBotIntervention();
    }

    // 3. Schedule next step logic
    const hasInteractions = step.chatMessage?.card?.actions && step.chatMessage.card.actions.length > 0;
    const shouldPause = isManualMode && hasInteractions;

    if (!shouldPause) {
      timerRef.current = setTimeout(() => {
        setCurrentStepIndex(prev => prev + 1);
      }, step.delay);
    }
  }, [activeScenario, currentStepIndex, isManualMode]);

  const handleSimulatedSend = () => {
      if (!activeScenario) return;
      const newMsgId = Math.random().toString(36);
      let targetChatId = '';
      
      let textMsgContent: SimMessage | null = null;
      let cardMsgContent: SimMessage | null = null;
      let updateText = '';

      if (activeScenario === ScenarioType.B_SIDE_CAMPAIGN_PRIVATE) {
          targetChatId = 'c1';
          updateText = '[房源卡片] 急售！万科·星雨华府...';
          
          textMsgContent = {
              id: newMsgId + '-text',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '【本周捡漏王】🔥 业主急需资金周转，低于小区均价 4000/平！\n\n📍雨花核心区·精装三房\n⏰ 限时 48 小时，手慢无！\n\n👇 真实房源，随时看房',
              time: '刚刚',
              type: 'text'
          };
          
          cardMsgContent = {
              id: newMsgId + '-card',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '急售！万科·星雨华府 89平 精装三房 满二唯一',
              image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              time: '刚刚',
              type: 'card'
          };
      }
      else if (activeScenario === ScenarioType.B_SIDE_CAMPAIGN_GROUP) {
          targetChatId = 'c2'; 
          updateText = '[深度研报] 2024河西“学区+品质”...';
          
          textMsgContent = {
              id: newMsgId + '-text',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '【深度研判】既要名校学区，又要居住品质，河西板块还有哪些“双全”选择？\n\n我们将近3年河西板块的成交数据进行了深度复盘，整理出这份《2024河西学区品质置换指南》。点击大图查看详情👇',
              time: '刚刚',
              type: 'text'
          };
          
          cardMsgContent = {
              id: newMsgId + '-card',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '2024版：河西“学区+品质”双优选房指南 (独家研报)',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              time: '刚刚',
              type: 'card'
          };
      }

      if (targetChatId && textMsgContent && cardMsgContent) {
          setSimChats(prev => {
              const updated = prev.map(c => {
                  if (c.id === targetChatId) {
                      return {
                          ...c,
                          lastMessage: updateText,
                          lastTime: '刚刚',
                          messages: [...c.messages, textMsgContent!, cardMsgContent!]
                      };
                  }
                  return c;
              });
              return updated;
          });
          setActiveChatId(targetChatId);
      }
  };

  const handleGroupPushComplete = () => {
      setSimChats(prev => {
          const textMsg: SimMessage = {
              id: 'msg-group-push-2-text',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '【深度研判】既要名校学区，又要居住品质，河西板块还有哪些“双全”选择？\n\n我们将近3年河西板块的成交数据进行了深度复盘，整理出这份《2024河西学区品质置换指南》。点击大图查看详情👇',
              time: '刚刚',
              type: 'text'
          };
          const cardMsg: SimMessage = {
              id: 'msg-group-push-2-card',
              sender: 'me',
              name: '房产顾问',
              avatar: 'https://ui-avatars.com/api/?name=Agent&background=0D8ABC&color=fff',
              content: '2024版：河西“学区+品质”双优选房指南 (独家研报)',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              time: '刚刚',
              type: 'card'
          };
          
          return prev.map(c => {
              if (c.id === 'c3') { 
                  return {
                      ...c,
                      lastMessage: '[深度研报] 2024河西“学区+品质”...',
                      lastTime: '刚刚',
                      messages: [...c.messages, textMsg, cardMsg],
                      unread: 1 
                  };
              }
              return c;
          });
      });
  };

  const handleBotIntervention = () => {
      setSimChats(prev => {
          const userQ: SimMessage = {
              id: 'msg-q-1',
              sender: 'other',
              name: '家长A',
              avatar: 'https://ui-avatars.com/api/?name=Parent&background=random',
              content: '@房产顾问 这份研报里的成交数据是哪个渠道的？保真吗？',
              time: '刚刚',
              type: 'text'
          };
          const botA: SimMessage = {
              id: 'msg-a-1',
              sender: 'me',
              name: '房产顾问 (AI助理)',
              avatar: 'https://ui-avatars.com/api/?name=AI&background=6366f1&color=fff',
              content: '您好，研报数据均来源于365淘房研究院对接的房产局备案系统，真实有效。我们筛选了近3年河西中部成交的458套房源进行分析。',
              time: '刚刚',
              type: 'text'
          };

          return prev.map(c => {
              if (c.id === 'c3') {
                  return {
                      ...c,
                      lastMessage: '房产顾问 (AI助理): 您好，研报数据均来源于...',
                      lastTime: '刚刚',
                      messages: [...c.messages, userQ, botA],
                      unread: 2
                  };
              }
              return c;
          });
      });
      setActiveChatId('c3');
  };

  useEffect(() => {
    if (activeScenario && currentStepIndex >= 0 && currentStepIndex < SCENARIOS[activeScenario].length) {
      processStep();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeScenario, currentStepIndex, processStep]);

  const handleNextStep = () => {
    setCurrentStepIndex(prev => prev + 1);
  };

  const filteredChats = simChats.filter(chat => {
      if (activeTab === 'private') return chat.type === 'private';
      if (activeTab === 'group') return chat.type === 'group';
      return true;
  });

  return (
    <div className="h-screen w-full flex bg-[#eef2f6] text-slate-800 font-sans overflow-hidden">
      
      {/* 0. INDEPENDENT PROCESS FLOW SIDEBAR */}
      <AnimatePresence>
        {activeScenario && (
            <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="h-full bg-white border-r border-slate-200 flex-shrink-0 z-[60] overflow-hidden"
            >
                <div className="w-[320px] h-full">
                    <ProcessFlow activeScenario={activeScenario} currentStepIndex={currentStepIndex} />
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Nav Rail - RE-STYLED for Youthful Look (Soft Blue-Gray) */}
      <div className="w-[64px] bg-[#eff3f8] flex flex-col items-center py-6 gap-6 z-50 flex-shrink-0 border-r border-slate-200/60">
        <div className="w-10 h-10 bg-[#ff9900] rounded-xl flex items-center justify-center shadow-lg shadow-orange-100/50 mb-2 overflow-hidden border border-orange-200">
             <span className="text-white font-black text-xs italic tracking-tighter">365</span>
        </div>
        
        {/* Private Chat Toggle */}
        <button 
            onClick={() => setActiveTab('private')}
            className={`flex flex-col items-center gap-1 w-full py-1 relative group`}
        >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
                ${activeTab === 'private' 
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-200 scale-105' 
                    : 'text-slate-400 hover:bg-white hover:text-slate-600 hover:shadow-sm'}`}>
                <User size={20} />
            </div>
            <span className={`text-[10px] font-bold transition-colors ${activeTab === 'private' ? 'text-indigo-600' : 'text-slate-400'}`}>私聊</span>
        </button>

        {/* Group Chat Toggle */}
        <button 
            onClick={() => setActiveTab('group')}
            className={`flex flex-col items-center gap-1 w-full py-1 relative group`}
        >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
                ${activeTab === 'group' 
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-200 scale-105' 
                    : 'text-slate-400 hover:bg-white hover:text-slate-600 hover:shadow-sm'}`}>
                <Users size={20} />
            </div>
            <span className={`text-[10px] font-bold transition-colors ${activeTab === 'group' ? 'text-indigo-600' : 'text-slate-400'}`}>群聊</span>
        </button>

        {/* Task Center Toggle */}
        <button 
            onClick={() => setActiveTab('tasks')}
            className={`flex flex-col items-center gap-1 w-full py-1 relative group`}
        >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
                ${activeTab === 'tasks' 
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-200 scale-105' 
                    : 'text-slate-400 hover:bg-white hover:text-slate-600 hover:shadow-sm'}`}>
                <ClipboardList size={20} />
            </div>
            <span className={`text-[10px] font-bold transition-colors ${activeTab === 'tasks' ? 'text-indigo-600' : 'text-slate-400'}`}>任务</span>
        </button>

        {/* Clues Toggle */}
        <button 
            onClick={() => setActiveTab('clues')}
            className={`flex flex-col items-center gap-1 w-full py-1 relative group`}
        >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
                ${activeTab === 'clues' 
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-200 scale-105' 
                    : 'text-slate-400 hover:bg-white hover:text-slate-600 hover:shadow-sm'}`}>
                <Target size={20} />
            </div>
            <span className={`text-[10px] font-bold transition-colors ${activeTab === 'clues' ? 'text-indigo-600' : 'text-slate-400'}`}>线索</span>
        </button>
        
        <div className="mt-auto flex flex-col gap-4 items-center">
            <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-600 transition-colors hover:shadow-sm" title="设置">
                <Settings size={20} />
            </button>
            <img src="https://ui-avatars.com/api/?name=Admin&background=random" className="w-10 h-10 rounded-xl border border-slate-200 shadow-sm" alt="User" title="当前用户: Admin" />
        </div>
      </div>

      {/* 1.5. Status Sidebar */}
      <StatusSidebar 
          activeTab={activeTab} 
          activeStatusFilter={activeStatusFilter} 
          onSelectStatus={setActiveStatusFilter} 
      />

      {/* 2. Left Column - Light Cool Gray */}
      <div className="w-[280px] flex-shrink-0 bg-[#f7f9fc] border-r border-slate-200 z-40 flex flex-col">
          {activeTab === 'tasks' ? (
              <TaskList onViewTask={viewTaskRecord} TASKS={taskHistory} /> 
          ) : activeTab === 'clues' ? (
              <ChatList 
                chats={simChats.filter(c => simClues.some(clue => clue.userId === c.id))} 
                activeChatId={activeChatId} 
                onSelectChat={handleSelectChat} 
                title={STATUS_OPTIONS.clues.find(o => o.id === activeStatusFilter)?.label || '全部线索'}
              />
          ) : (
              <ChatList 
                chats={filteredChats} 
                activeChatId={activeChatId} 
                onSelectChat={handleSelectChat} 
                title={STATUS_OPTIONS[activeTab]?.find(o => o.id === activeStatusFilter)?.label || '全部会话'}
              />
          )}
      </div>

      {/* 3. Middle Column - Standard Chat Gray */}
      <div className="flex-1 min-w-0 flex flex-col z-0 relative bg-[#f0f2f5]">
          <SimulatedChatWindow 
            chat={simChats.find(c => c.id === activeChatId) || null} 
            allChats={simChats}
            openedChatIds={openedChatIds}
            onCloseChat={handleCloseChat}
            onSelectChat={handleSelectChat}
            activeClue={simClues.find(c => c.id === activeClueId) || null}
            onSelectClue={(clueId) => {
                setActiveClueId(clueId);
            }}
            showClues={activeTab === 'clues'}
            readOnly={activeTab === 'clues'}
            isProfileOpen={isProfileOpen}
            setIsProfileOpen={handleSetProfileOpen}
          />
      </div>

      {/* 4. Floating Copilot Panel */}
      <AnimatePresence>
        {isCopilotOpen && (
          <motion.div 
            initial={{ x: 420, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 420, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute right-0 top-0 bottom-0 w-[420px] bg-white border-l border-slate-100 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] z-[70] flex flex-col"
          >
             {/* Copilot Header */}
             <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 bg-white/95 backdrop-blur z-20">
                 <div className="flex items-center gap-2">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm transition-colors ${activeScenario ? 'bg-gradient-to-tr from-indigo-500 to-purple-500' : 'bg-slate-200 text-slate-400'}`}>
                         <Bot size={16} />
                     </div>
                     <div>
                         <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                            营销 Copilot 助手
                            <span className="px-1.5 py-0.5 rounded-sm bg-[#ff9900] text-white text-[9px] font-bold">365淘房</span>
                         </h2>
                         <div className="flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${activeScenario ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></span>
                            <span className="text-[10px] text-slate-500 font-medium">
                                {activeScenario ? '任务记录 (已归档)' : '空闲 · 等待指令'}
                            </span>
                         </div>
                     </div>
                 </div>

                 <div className="flex items-center gap-2">
                     <button 
                        onClick={reset}
                        className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors flex items-center gap-1"
                        title={activeScenario ? "退出记录" : "重置系统 (清空所有记录)"}
                     >
                         <RotateCcw size={18} />
                     </button>
                     <button 
                        onClick={() => handleSetCopilotOpen(false)}
                        className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors flex items-center gap-1"
                        title="关闭 Copilot"
                     >
                         <ChevronRight size={18} />
                     </button>
                 </div>
             </div>

             {/* Right Panel Content */}
             <div className="flex-1 min-h-0 relative bg-white flex flex-col">
                <ChatInterface 
                    messages={messages} 
                    isThinking={false}
                    scenario={activeScenario}
                    isManualMode={isManualMode}
                    onManualStep={handleNextStep}
                    quickTasks={TASK_TEMPLATES}
                    onStartTask={startScenario}
                />
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button for Copilot */}
      <AnimatePresence>
        {!isCopilotOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => handleSetCopilotOpen(true)}
            className="absolute right-6 bottom-6 w-14 h-14 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full shadow-lg shadow-indigo-200 flex items-center justify-center text-white hover:scale-105 transition-transform z-[60]"
            title="打开 Copilot"
          >
            <Bot size={24} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
