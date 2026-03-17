
import { SystemNode, ScenarioStep, ScenarioType, FlowStep } from './types';

export const NODES: SystemNode[] = [
  // The Target Audience
  { id: 'USER', label: 'C端客户池', type: 'user', x: 50, y: 88, icon: 'User', description: '全域流量 / 潜在购房者' },
  
  // The Brain
  { id: 'AGENT', label: '营销 Copilot', subLabel: 'Orchestrator', type: 'core', x: 50, y: 45, icon: 'BrainCircuit', description: '意图理解 / 任务编排 / 策略分发' },
  
  // Capabilities (Skills)
  { id: 'S1', label: '客群圈选引擎', subLabel: 'CDP Skill', type: 'skill', x: 15, y: 25, icon: 'Users', description: '多维标签筛选 / 潜客画像分析' },
  { id: 'S2', label: '内容工场', subLabel: 'AIGC Skill', type: 'skill', x: 85, y: 25, icon: 'FileText', description: '营销话术生成 / 楼盘海报合成' },
  
  // Execution Channels
  { id: 'S3A', label: '企微触达', subLabel: 'Channel', type: 'skill', x: 25, y: 70, icon: 'Send', description: '企业微信群发 / 朋友圈推送' },
  { id: 'S3B', label: '智能接待', subLabel: 'Bot', type: 'sub-agent', x: 75, y: 70, icon: 'Bot', description: '7x24h 自动应答 / 线索清洗' },
  
  // External/Legacy
  { id: 'S4', label: '运营管理', subLabel: 'Dashboard', type: 'skill', x: 10, y: 50, icon: 'LayoutDashboard', description: '人工干预 / 效果看板' },
  { id: 'S5', label: '机会分配', subLabel: 'Sales', type: 'skill', x: 90, y: 50, icon: 'Zap', description: '高意向线索分发至经纪人' },
];

export const FLOW_STEPS: Record<ScenarioType, FlowStep[]> = {
    [ScenarioType.B_SIDE_CAMPAIGN_PRIVATE]: [
        { id: 'f1', label: '指令解析与意图识别', description: '识别用户营销诉求 (刚需/捡漏)', icon: 'BrainCircuit', triggerStepIndex: 0 },
        { id: 'f2', label: '营销策略匹配', description: '匹配策略：私域低价召回', icon: 'Sparkles', triggerStepIndex: 1 },
        { id: 'f3', label: '圈选参数确认', description: '确认板块、预算及核心标签', icon: 'SlidersHorizontal', triggerStepIndex: 2 },
        { id: 'f4', label: 'CDP 客群圈选', description: '执行 SQL 检索高潜用户 (342人)', icon: 'Users', triggerStepIndex: 4 },
        { id: 'f5', label: '自动化任务编排', description: '生成 Pipeline 任务流', icon: 'Workflow', triggerStepIndex: 7 },
        { id: 'f6', label: 'AIGC 内容生成', description: '生成“捡漏”主题海报与话术', icon: 'FileText', triggerStepIndex: 9 },
        { id: 'f7', label: '多渠道触达执行', description: '分发至企业微信与朋友圈', icon: 'Send', triggerStepIndex: 10 },
        { id: 'f8', label: '执行结果反馈', description: '收集触达数据与回执', icon: 'CheckCircle2', triggerStepIndex: 11 },
    ],
    [ScenarioType.B_SIDE_CAMPAIGN_GROUP]: [
        { id: 'f1', label: '指令解析与意图识别', description: '识别用户营销诉求 (改善/学区)', icon: 'BrainCircuit', triggerStepIndex: 0 },
        { id: 'f2', label: '社群运营策略匹配', description: '匹配策略：高价值内容营销', icon: 'Sparkles', triggerStepIndex: 1 },
        { id: 'f3', label: '圈选参数确认', description: '确认学区需求与资产等级', icon: 'SlidersHorizontal', triggerStepIndex: 2 },
        { id: 'f4', label: 'CDP 社群画像定位', description: '定位 12 个高匹配度社群', icon: 'Users', triggerStepIndex: 4 },
        { id: 'f5', label: '自动化任务编排', description: '启动社群运营 Pipeline', icon: 'Workflow', triggerStepIndex: 7 },
        { id: 'f6', label: '深度内容生成', description: '生成“学区+品质”分析研报', icon: 'FileText', triggerStepIndex: 9 },
        { id: 'f7', label: '社群并发推送', description: '执行多群自动消息分发', icon: 'MessageSquare', triggerStepIndex: 10 },
        { id: 'f8', label: '智能互动监测', description: 'AI 助理介入群内答疑', icon: 'Bot', triggerStepIndex: 12 },
    ],
    [ScenarioType.URGENT_INTERVENTION]: [
        { id: 'f1', label: '实时风险监控', description: '全量对话关键词扫描', icon: 'Eye', triggerStepIndex: 0 },
        { id: 'f2', label: '高危风险预警', description: '识别敏感词：骗人/投诉/房管局', icon: 'AlertTriangle', triggerStepIndex: 1 },
        { id: 'f3', label: 'AI 熔断与调度', description: '暂停机器人，升级人工服务', icon: 'GitMerge', triggerStepIndex: 2 },
        { id: 'f4', label: '服务工单流转', description: '创建高级投诉工单并分发', icon: 'ClipboardList', triggerStepIndex: 3 },
    ],
    [ScenarioType.C_SIDE_INQUIRY]: [
        { id: 'f1', label: '用户需求探寻', description: '识别购房意向与预算', icon: 'Search', triggerStepIndex: 0 },
        { id: 'f2', label: 'RAG 房源匹配', description: '检索房源字典匹配最优解', icon: 'Database', triggerStepIndex: 2 },
        { id: 'f3', label: '智能导购推荐', description: '生成个性化推荐话术', icon: 'MessageCircle', triggerStepIndex: 3 },
        { id: 'f4', label: '线索清洗与分发', description: '确认意向，转交经纪人', icon: 'UserCheck', triggerStepIndex: 5 },
    ]
};

export const SCENARIOS: Record<ScenarioType, ScenarioStep[]> = {
  // 场景 1：【刚需 + 价格敏感】 -> 私域/朋友圈捡漏推送
  [ScenarioType.B_SIDE_CAMPAIGN_PRIVATE]: [
    {
      activeNode: 'AGENT',
      chatMessage: { 
        sender: 'user', 
        content: '帮我针对【刚需 + 价格敏感】的同质化客户，圈出来最近在看雨花板块的人，发一条“本周捡漏”的急售房源信息，建立频道期待。' 
      },
      log: { type: 'info', source: 'AGENT', message: '收到指令: 1.圈人(刚需/价格敏感) 2.策略(低价捡漏) 3.触达(私域召回)' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      targetNode: 'AGENT',
      log: { type: 'thought', source: 'AGENT', message: '策略匹配: Strategy "Low Price Recall" -> Target: Private Chat & Moments' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      chatMessage: { 
        sender: 'agent', 
        content: '已识别“最近”为模糊时间指令。系统为您预设了 **近7天** 的时间范围和 **浏览>3次** 的高频标准。请确认或点击修改：',
        card: {
          title: '📋 刚需客群圈选参数确认',
          type: 'parameter-confirmation',
          data: {
             '时间跨度 (默认)': '近 7 天',
             '高频标准 (默认)': '浏览房源 > 3 次',
             '核心标签': '刚需 / 价格敏感',
             '意向板块': '雨花 / 板桥',
             '总价预算': '250万 - 350万'
          },
          actions: ['修改默认值', '确认执行']
        }
      },
      log: { type: 'action', source: 'AGENT', message: 'Parameter Confirm: Set defaults [Recent=7d, Freq>3].' },
      delay: 3000
    },
    {
      activeNode: 'AGENT',
      targetNode: 'S1',
      chatMessage: { sender: 'user', content: '没问题，确认。' },
      log: { type: 'thought', source: 'AGENT', message: 'User Confirmed -> Call CDP (S1)' },
      delay: 1500
    },
    {
      activeNode: 'S1',
      log: { type: 'tool', source: 'S1', message: 'SQL: SELECT * FROM users WHERE tag IN ("rigid") AND view_count_7d > 3' },
      delay: 2000
    },
    {
      activeNode: 'S1',
      targetNode: 'AGENT',
      chatMessage: { 
        sender: 'agent', 
        content: '圈选完成。共找到 342 位符合条件的客户。是否生成“低于市价急售”的捡漏文案并执行推送？',
        card: {
          title: '👥 待召回潜客画像',
          type: 'profile-list',
          data: {
             '项目': '雨花核心区',
             '覆盖人数': '342 人',
             '标签': '刚需捡漏'
          },
          items: [
            {
                id: 'p1',
                title: '陈先生 (138****1234)',
                subtitle: '首套刚需 · 犹豫期',
                tags: ['关注降价', '首付敏感'],
                avatar: 'https://ui-avatars.com/api/?name=Chen&background=random'
            },
            {
                id: 'p2',
                title: '刘女士 (159****5678)',
                subtitle: '婚房 · 看房活跃',
                tags: ['对比新房', '急需入住'],
                avatar: 'https://ui-avatars.com/api/?name=Liu&background=random'
            },
            {
                id: 'p3',
                title: '张先生 (136****9988)',
                subtitle: '投资/自住 · 捡漏心态',
                tags: ['深夜活跃', '浏览特价房'],
                avatar: 'https://ui-avatars.com/api/?name=Zhang&background=random'
            }
          ],
          actions: ['重新圈选', '生成并发送']
        }
      },
      log: { type: 'info', source: 'S1', message: 'CDP Result: 342 High Potential Users.' },
      delay: 4000
    },
    {
      activeNode: 'AGENT',
      targetNode: 'S2',
      chatMessage: { 
          sender: 'user', 
          content: '引用这批人，生成捡漏文案，发给他们。' 
      },
      log: { type: 'thought', source: 'AGENT', message: 'Pipeline: S2(Gen Content) -> S3A(Private Message)' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      chatMessage: {
        sender: 'agent',
        content: '任务已启动，私域召回流水线 (Pipeline) 运行中：',
        card: {
          title: '⚡ 自动化任务流 (Auto-Pipeline)',
          type: 'notification',
          items: [
             { id: 'step1', title: '1. 锁定 342 位刚需潜客', subtitle: '✅ 已就绪' },
             { id: 'step2', title: '2. 生成“捡漏”房源海报', subtitle: '🔄 生成中...' },
             { id: 'step3', title: '3. 企微私聊/朋友圈触达', subtitle: '⏳ 待执行' }
          ]
        }
      },
      log: { type: 'action', source: 'AGENT', message: 'Pipeline Status: Running.' },
      delay: 2500
    },
    {
      activeNode: 'S2',
      targetNode: 'S3A',
      chatMessage: { 
        sender: 'agent', 
        content: '文案已生成。策略：“强调性价比 + 限时急售”。即将执行发送...',
        card: {
          title: '✨ 捡漏房源推送预览',
          type: 'property',
          content: '【本周捡漏王】🔥 业主急需资金周转，低于小区均价 4000/平！\n\n📍雨花核心区·精装三房\n⏰ 限时 48 小时，手慢无！\n\n👇 真实房源，随时看房',
          property: {
              title: '急售！万科·星雨华府 89平 精装三房 满二唯一',
              imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              tags: ['急售', '低于均价', '得房率高', '全明户型'],
              subtitle: '单价 2.8万/平 (同户型成交 3.2万)',
              price: '249万',
              layout: '3室2厅',
              area: '89m²',
              source: '房源字典'
          },
          actions: ['取消', '立即发送']
        }
      },
      log: { type: 'info', source: 'S2', message: 'Content Generated: "Flash Sale" Template.' },
      delay: 3500
    },
    {
      activeNode: 'S3A',
      targetNode: 'S3A',
      chatMessage: { 
          sender: 'agent', 
          content: '正在执行私域触达，发送进度如下：',
          card: {
            title: '🚀 私域推送进度 (Private Reach)',
            type: 'notification',
            items: [
               { id: 'p1', title: '高意向用户 (私聊)', subtitle: '✅ 已发送 (128人)' },
               { id: 'p2', title: '潜在关注用户 (朋友圈可见)', subtitle: '✅ 已发布 (214人)' },
               { id: 'p3', title: '用户回复监控', subtitle: '🔄 监听中...' }
            ]
          }
      },
      log: { type: 'action', source: 'S3A', message: 'Sending WeCom Messages & Moments...' },
      delay: 3000
    },
    {
      activeNode: 'S3A',
      targetNode: 'USER',
      chatMessage: { sender: 'system', content: '🚀 [自动执行] 342 条信息已送达。预计召回率 15%。' },
      log: { type: 'action', source: 'S3A', message: 'Batch Send Complete.' },
      delay: 2000
    }
  ],

  // 场景 2：【改善 + 学区需求】 -> 社群深度内容运营
  [ScenarioType.B_SIDE_CAMPAIGN_GROUP]: [
    {
      activeNode: 'AGENT',
      chatMessage: { 
        sender: 'user', 
        content: '针对【改善 + 学区需求】的客户群，帮我生成一份“学区与品质双赢”的深度分析，并推送给相关的置换交流群。' 
      },
      log: { type: 'info', source: 'AGENT', message: '收到社群运营指令: 1.客群(改善+学区) 2.内容(深度分析) 3.渠道(群发)' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      targetNode: 'AGENT',
      log: { type: 'thought', source: 'AGENT', message: '策略匹配: Scenario #2 (Quality+School) -> Strategy: Content Marketing -> Channel: WeChat Groups' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      chatMessage: { 
        sender: 'agent', 
        content: '已为您匹配“品质学区置换”运营策略。针对群活跃度，系统默认**近30天**有互动为活跃。请确认圈选维度：',
        card: {
          title: '📋 目标客群参数确认',
          type: 'parameter-confirmation',
          data: {
             '活跃周期 (默认)': '近 30 天',
             '互动标准 (默认)': '发言 > 5 次 或 浏览 > 10 次',
             '核心标签': '改善型 + 学区关注',
             '意向板块': '河西 / 南部新城',
             '资产等级': '800万 - 1500万'
          },
          actions: ['调整默认值', '确认圈选']
        }
      },
      log: { type: 'action', source: 'AGENT', message: '发起参数确认: Tags=[Improvement, School], Active=30d(Default)' },
      delay: 3000
    },
    {
      activeNode: 'AGENT',
      targetNode: 'S1',
      chatMessage: { sender: 'user', content: '确认，开始圈选。' },
      log: { type: 'thought', source: 'AGENT', message: '用户确认 -> 调用 CDP (S1) 执行圈选' },
      delay: 1500
    },
    {
      activeNode: 'S1',
      log: { type: 'tool', source: 'S1', message: 'Querying CDP... Segment: "Quality_School_Seekers_Hexi"' },
      delay: 2000
    },
    {
      activeNode: 'S1',
      targetNode: 'AGENT',
      chatMessage: { 
        sender: 'agent', 
        content: '圈选完成。共覆盖 458 位高意向客户，主要分布在以下社群。是否生成“深度分析”物料并执行群推送？',
        card: {
          title: '👥 社群画像分布',
          type: 'profile-list',
          data: {
             '覆盖人数': '458 人',
             '主要诉求': '名校双学区 / 品质次新',
             '分布社群': '12 个'
          },
          items: [
            {
                id: 'p1',
                title: '河西中部置换交流群',
                subtitle: '群成员匹配度: 85%',
                tags: ['活跃度高', '学区讨论热烈'],
                avatar: 'Groups'
            },
            {
                id: 'p2',
                title: '丹若园/海棠园业主群',
                subtitle: '群成员匹配度: 60%',
                tags: ['资产置换', '品质敏感'],
                avatar: 'Groups'
            },
             {
                id: 'p3',
                title: '南京名校家长互助会',
                subtitle: '群成员匹配度: 92%',
                tags: ['学区刚需', '焦虑感强'],
                avatar: 'Groups'
            }
          ],
          actions: ['调整范围', '生成并推送']
        }
      },
      log: { type: 'info', source: 'S1', message: 'S1 Result: 458 users across 12 WeChat Groups.' },
      delay: 4000
    },
    {
      activeNode: 'AGENT',
      targetNode: 'S2',
      chatMessage: { 
          sender: 'user', 
          content: '生成分析图，直接执行群推送。' 
      },
      log: { type: 'thought', source: 'AGENT', message: '⚡ 执行流: AIGC(Content) -> BatchPush(WeChat Groups)' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      chatMessage: {
        sender: 'agent',
        content: '任务已启动，社群运营流水线 (Pipeline) 运行中：',
        card: {
          title: '⚡ 自动化任务流 (Auto-Pipeline)',
          type: 'notification',
          items: [
             { id: 'step1', title: '1. 锁定 12 个目标社群', subtitle: '✅ 已就绪 (458人)' },
             { id: 'step2', title: '2. 生成“学区+品质”分析图', subtitle: '🔄 生成中...' },
             { id: 'step3', title: '3. 多群并发触达', subtitle: '⏳ 待执行' }
          ]
        }
      },
      log: { type: 'action', source: 'AGENT', message: 'Pipeline Status: Generating Content...' },
      delay: 2500
    },
    {
      activeNode: 'S2',
      log: { type: 'tool', source: 'S2', message: 'AIGC Generating Image... Topic: "Education vs Quality Trade-off Analysis"' },
      delay: 2000
    },
    {
      activeNode: 'S2',
      targetNode: 'S3A',
      chatMessage: { 
        sender: 'agent', 
        content: '深度分析物料已生成，策略判定为“高价值内容召回”。即将推送到社群...',
        card: {
          title: '📊 待推送内容预览',
          type: 'property', // Reusing property card layout for content preview
          content: '【深度研判】既要名校学区，又要居住品质，河西板块还有哪些“双全”选择？\n\n我们将近3年河西板块的成交数据进行了深度复盘，整理出这份《2024河西学区品质置换指南》。点击大图查看详情👇',
          property: {
              title: '2024版：河西“学区+品质”双优选房指南 (独家研报)',
              imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              tags: ['独家数据', '学区测评', '避坑指南'],
              subtitle: '365淘房研究院 · 出品',
              price: '深度',
              layout: '分析',
              area: '研报',
              source: '内部数据'
          },
          actions: ['停止发送', '立即推送']
        }
      },
      log: { type: 'info', source: 'S2', message: 'Content Ready. Type: Infographic/Article.' },
      delay: 3500
    },
    {
      activeNode: 'S3A',
      targetNode: 'S3A',
      chatMessage: { 
          sender: 'agent', 
          content: '正在执行社群分发策略，实时推送进度：',
          card: {
            title: '🚀 多群推送进度 (Multi-Group Push)',
            type: 'notification',
            items: [
               { id: 'g1', title: '河西中部置换交流群', subtitle: '✅ 已发送' },
               { id: 'g2', title: '南京名校家长互助会', subtitle: '✅ 已发送' },
               { id: 'g3', title: '丹若园/海棠园业主群', subtitle: '🔄 发送中...' },
               { id: 'g4', title: '顾问朋友圈 (SOP)', subtitle: '⏳ 等待队列' }
            ]
          }
      },
      log: { type: 'action', source: 'S3A', message: 'Broadcasting to WeChat Groups & Moments...' },
      delay: 3000
    },
    {
      activeNode: 'S3A',
      targetNode: 'USER',
      chatMessage: { sender: 'system', content: '🚀 [自动执行] 社群推送已完成！覆盖 12 个社群，触达 458 人。' },
      log: { type: 'action', source: 'S3A', message: 'Group Push Complete.' },
      delay: 2500
    },
    {
      activeNode: 'S3B',
      targetNode: 'USER',
      chatMessage: { sender: 'system', content: '🔔 提示：检测到“家长互助会”群内有 5 人对研报提问，智能助理已介入答疑。' },
      log: { type: 'info', source: 'S3B', message: 'Group Reply Detected -> Bot Auto-Reply Active' },
      delay: 2000
    }
  ],

  [ScenarioType.URGENT_INTERVENTION]: [
    {
      activeNode: 'USER',
      chatMessage: { sender: 'user', content: '你们销售是不是骗人？说好的返点到现在还没给！再不解决我就去房管局了！' },
      log: { type: 'info', source: 'USER', message: '监测到高风险关键词: 骗人, 房管局' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      log: { type: 'thought', source: 'AGENT', message: '⚠️ 风险预警: 投诉风险 (Level High) -> 触发人工干预流程' },
      delay: 1000
    },
    {
      activeNode: 'AGENT',
      targetNode: 'S4',
      log: { type: 'action', source: 'AGENT', message: '调度: 暂停 AI 接待 -> 通知运营主管 (S4)' },
      delay: 1000
    },
    {
      activeNode: 'S4',
      targetNode: 'USER',
      chatMessage: { sender: 'system', content: '【系统接管】已为您接入高级服务专员“李经理”，正在查看您的记录，请稍候。' },
      log: { type: 'tool', source: 'S4', message: '工单已创建: Ticket #COMPLAINT_992' },
      delay: 1500
    }
  ],
  [ScenarioType.C_SIDE_INQUIRY]: [
    {
      activeNode: 'USER',
      targetNode: 'AGENT',
      chatMessage: { sender: 'user', content: '我想在河西看个三房，预算800万左右，有推荐吗？' },
      log: { type: 'info', source: 'USER', message: '用户主动咨询: 购房需求' },
      delay: 1500
    },
    {
      activeNode: 'AGENT',
      targetNode: 'S3B',
      log: { type: 'thought', source: 'AGENT', message: '意图识别: 购房导购 -> 提取实体 {Loc:河西, Room:3, Price:800w} -> S3b 接待' },
      delay: 1500
    },
    {
      activeNode: 'S3B',
      log: { type: 'tool', source: 'S3B', message: 'RAG 检索: 搜索房源库 -> Match Top 2' },
      delay: 2000
    },
    {
      activeNode: 'S3B',
      targetNode: 'USER',
      chatMessage: { sender: 'agent', content: '河西这个预算主要推荐这两个盘：\n1. 长江华府：品质好，得房率高，有一套低楼层的特价房。\n2. 颐和源璟：位置核心，但这个预算可能只能看小户型。\n\n您更看重学区还是居住舒适度？' },
      log: { type: 'action', source: 'S3B', message: '生成回复: 推荐房源 + 引导提问' },
      delay: 2500
    },
    {
      activeNode: 'USER',
      targetNode: 'S3B',
      chatMessage: { sender: 'user', content: '要舒适度高的，最好是新一点的。' },
      log: { type: 'info', source: 'USER', message: '用户反馈: 偏好舒适度, 次新房' },
      delay: 1500
    },
    {
      activeNode: 'S3B',
      targetNode: 'S5',
      log: { type: 'thought', source: 'S3B', message: '判断: 意向明确 -> 达到“有效线索”标准 -> 转交经纪人 (S5)' },
      delay: 1000
    },
    {
      activeNode: 'S5',
      chatMessage: { sender: 'system', content: '已为您分配资深经纪人[张强]，他将为您提供一对一专属带看服务。' },
      log: { type: 'action', source: 'S5', message: '线索分发成功: Agent_ID 8821 (Accepted)' },
      delay: 1500
    }
  ]
};
