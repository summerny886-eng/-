
export type NodeId = 'USER' | 'AGENT' | 'S1' | 'S2' | 'S3A' | 'S3B' | 'S4' | 'S5';

export interface SystemNode {
  id: NodeId;
  label: string;
  subLabel?: string;
  type: 'core' | 'skill' | 'sub-agent' | 'user';
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  icon: string;
  description: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  type: 'thought' | 'action' | 'tool' | 'info';
  source: NodeId;
  message: string;
}

export interface CardItem {
  id: string;
  title: string;
  subtitle: string;
  tags?: string[];
  avatar?: string;
}

export interface PropertyInfo {
  title: string;
  imageUrl: string;
  tags: string[];
  price: string;
  layout: string;
  area: string;
  subtitle: string;
  source?: string;
}

export interface CardData {
  title: string;
  type: 'selection' | 'content' | 'notification' | 'profile-list' | 'parameter-confirmation' | 'property';
  data?: Record<string, string>;
  content?: string;
  items?: CardItem[];
  actions?: string[];
  property?: PropertyInfo;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  content: string;
  time: string;
  isThinking?: boolean;
  card?: CardData;
}

export interface ScenarioStep {
  activeNode: NodeId;
  targetNode?: NodeId; // If moving data
  log?: Omit<LogEntry, 'id' | 'timestamp'>;
  chatMessage?: Omit<ChatMessage, 'id' | 'time'>;
  delay: number;
}

export interface FlowStep {
    id: string;
    label: string;
    description: string;
    icon: string; // Lucide icon name
    triggerStepIndex: number; // The scenario step index that activates this flow step
}

export enum ScenarioType {
  B_SIDE_CAMPAIGN_PRIVATE = 'B_SIDE_CAMPAIGN_PRIVATE', // 场景1：刚需捡漏（私域）
  B_SIDE_CAMPAIGN_GROUP = 'B_SIDE_CAMPAIGN_GROUP',     // 场景2：学区置换（社群）
  URGENT_INTERVENTION = 'URGENT_INTERVENTION',
  C_SIDE_INQUIRY = 'C_SIDE_INQUIRY',
}

// --- New Types for Simulated IM ---

export interface SimMessage {
    id: string;
    sender: 'me' | 'other';
    name: string;
    avatar: string;
    content: string; // Text content
    image?: string; // Optional image card
    time: string;
    type: 'text' | 'card';
    clueId?: string; // Optional Clue ID for dividing sessions
    isAI?: boolean; // Indicates if the message is from an AI assistant
}

export interface ClueRecord {
    id: string;
    time: string;
    action: string;
    operator: string;
    note?: string;
}

export interface ClueFlowRecord {
    id: string;
    state: '生成' | '分配' | '失效';
    time: string;
    assigner?: string;
    assignee?: string;
    reason?: '时间到期' | '手动失效';
    operator?: string;
}

export interface ClueFeedbackRecord {
    id: string;
    agentName: string;
    time: string;
    hasLeftInfo: boolean;
    hasViewed: boolean;
    hasDealed: boolean;
    remark: string;
}

export interface ClueJudgmentRecord {
    id: string;
    status: '留资' | '带看' | '成交';
    operator: string;
    time: string;
    remark: string;
}

export interface SimClue {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    status: 'pending' | 'active' | 'closed'; // 待分配, 生效中, 已失效
    boundAgents: string[];
    source: string;
    createdAt: string;
    records: ClueRecord[];
    agentMarkers: string[];
    operationJudgment: string;
    messages: SimMessage[];
    
    // New fields
    businessType?: '新房' | '二手房' | '其他';
    lastAssignee?: string;
    agentFollowUpStatus?: '待跟进' | '已跟进';
    agentFeedbackStatus?: '待标记' | '已标记';
    platformJudgmentStatus?: '已判客' | '未判客';
    machineJudgmentResult?: '有效' | '无效';
    clueRemark?: string;
    
    flowRecords?: ClueFlowRecord[];
    feedbackRecords?: ClueFeedbackRecord[];
    judgmentRecords?: ClueJudgmentRecord[];
}

export interface SimChat {
    id: string;
    type: 'private' | 'group';
    name: string;
    avatar: string; // URL or Initials
    lastMessage: string;
    lastTime: string;
    unread: number;
    messages: SimMessage[];
    tags?: string[]; // e.g., "刚需", "河西"
    hasConflict?: boolean;
}
