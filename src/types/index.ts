export interface ExpertConfig {
  role: string;
  standard: string;
  focus: string;
  customDescription?: string;
}

export interface QuestionData {
  content: string;
  fileUrl?: string;
  fileType?: string;
  fileName?: string;
  fileContent?: string; // 文件解析后的文本内容
}

export interface ModelResponse {
  model: string;
  modelName: string;
  provider: string;
  content: string;
  latency?: number;
  cost?: number; // 成本（元）
}

export interface AnalysisComment {
  model: string;
  tag: string;
  comment: string;
}

export interface AnalysisResult {
  bestChoice: string;
  reason: string;
  comments: AnalysisComment[];
  riskAlert?: string; // 风险提示
}

export interface ComparisonResult {
  question: string;
  expert: ExpertConfig;
  responses: ModelResponse[];
  analysis: AnalysisResult;
  createdAt: string;
  fileInfo?: {
    name: string;
    type: string;
    size: number;
  };
}

export type Step = 1 | 2 | 3;

// 针对律师和知识工作者的角色
export const ROLES = [
  { value: 'lawyer', label: '执业律师', description: '注重法律准确性、条款严谨性、实务可操作性' },
  { value: 'paralegal', label: '律师助理', description: '注重信息完整、格式规范、便于整理' },
  { value: 'legal_counsel', label: '企业法务', description: '注重合规性、风险控制、商业可行性' },
  { value: 'consultant', label: '咨询顾问', description: '注重逻辑严密、分析全面、建议可行' },
  { value: 'researcher', label: '学术研究员', description: '注重理论深度、引用规范、论证严谨' },
  { value: 'custom', label: '自定义身份', description: '根据您的特定需求定制评审标准' },
];

export const STANDARDS = [
  { value: 'strict', label: '严格标准', description: '高标准、严要求，追求专业极致' },
  { value: 'balanced', label: '平衡标准', description: '兼顾专业性与实用性' },
  { value: 'practical', label: '实用标准', description: '注重实际可用，快速解决问题' },
];

export const FOCUSES = [
  { value: 'accuracy', label: '准确性优先', description: '法律条文准确、无错误' },
  { value: 'completeness', label: '完整性优先', description: '全面详尽、不遗漏要点' },
  { value: 'risk', label: '风险识别优先', description: '重点关注潜在风险点' },
  { value: 'efficiency', label: '效率优先', description: '简洁直接、快速获取核心' },
];

// 国内AI模型配置（按性价比排序）
export const MODELS = {
  // 免费/高性价比模型（优先推荐）
  'doubao-lite': { 
    name: '豆包Lite', 
    provider: '字节跳动', 
    color: 'bg-blue-500',
    costPer1K: 0.0003, // 约¥0.0003/1K tokens，几乎免费
    maxTokens: 4096,
    features: ['速度快', '成本低', '日常法律问答'],
    recommended: true
  },
  'glm-4-flash': { 
    name: 'GLM-4-Flash', 
    provider: '智谱AI', 
    color: 'bg-purple-500',
    costPer1K: 0.0005, // 约¥0.0005/1K tokens，免费额度充足
    maxTokens: 8192,
    features: ['免费额度高', '中文理解好', '法律场景优化'],
    recommended: true
  },
  'qwen-turbo': { 
    name: '通义千问-Turbo', 
    provider: '阿里云', 
    color: 'bg-orange-500',
    costPer1K: 0.002, // 约¥0.002/1K tokens
    maxTokens: 8192,
    features: ['性价比高', '长文本支持', '文档理解'],
    recommended: true
  },
  // 付费模型（高质量）
  'doubao-pro': { 
    name: '豆包Pro', 
    provider: '字节跳动', 
    color: 'bg-blue-600',
    costPer1K: 0.005, // 约¥0.005/1K tokens
    maxTokens: 8192,
    features: ['质量高', '逻辑严密', '复杂分析'],
    recommended: false
  },
  'glm-4': { 
    name: 'GLM-4', 
    provider: '智谱AI', 
    color: 'bg-purple-600',
    costPer1K: 0.01, // 约¥0.01/1K tokens
    maxTokens: 8192,
    features: ['高质量', '专业性强', '法律场景'],
    recommended: false
  },
  'qwen-max': { 
    name: '通义千问-Max', 
    provider: '阿里云', 
    color: 'bg-orange-600',
    costPer1K: 0.02, // 约¥0.02/1K tokens
    maxTokens: 8192,
    features: ['顶级质量', '长文本', '深度分析'],
    recommended: false
  },
  // 长文本模型（文件处理专用）
  'kimi-latest': { 
    name: 'Kimi', 
    provider: 'Moonshot', 
    color: 'bg-green-500',
    costPer1K: 0.012, // 约¥0.012/1K tokens
    maxTokens: 200000, // 支持超长文本
    features: ['超长文本', '文件理解', '中文优化'],
    recommended: false
  },
};

// 文件类型支持
export const SUPPORTED_FILE_TYPES = [
  { type: 'application/pdf', ext: '.pdf', name: 'PDF文档', maxSize: 20 * 1024 * 1024 },
  { type: 'application/msword', ext: '.doc', name: 'Word文档', maxSize: 10 * 1024 * 1024 },
  { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', ext: '.docx', name: 'Word文档', maxSize: 10 * 1024 * 1024 },
  { type: 'text/plain', ext: '.txt', name: '文本文件', maxSize: 5 * 1024 * 1024 },
  { type: 'image/jpeg', ext: '.jpg', name: 'JPEG图片', maxSize: 10 * 1024 * 1024 },
  { type: 'image/png', ext: '.png', name: 'PNG图片', maxSize: 10 * 1024 * 1024 },
];

// 使用场景推荐
export const USAGE_SCENARIOS = {
  'contract_review': {
    name: '合同审查',
    description: '审查合同条款，识别风险点',
    recommendedModels: ['glm-4-flash', 'doubao-lite', 'qwen-turbo'],
    promptTemplate: '请作为专业律师，审查以下合同内容，重点关注：1）风险条款 2）不利条款 3）缺失条款 4）修改建议'
  },
  'legal_research': {
    name: '法律研究',
    description: '法律问题研究、案例分析',
    recommendedModels: ['glm-4', 'qwen-max', 'doubao-pro'],
    promptTemplate: '请对以下法律问题进行深入研究，提供：1）相关法条 2）典型案例 3）学理分析 4）实务建议'
  },
  'document_analysis': {
    name: '文档分析',
    description: '分析法律文件、证据材料',
    recommendedModels: ['kimi-latest', 'qwen-turbo', 'glm-4-flash'],
    promptTemplate: '请分析以下文档内容，提取关键信息：1）核心事实 2）争议焦点 3）证据链 4）法律适用'
  },
  'legal_writing': {
    name: '文书起草',
    description: '起草法律文书、律师函',
    recommendedModels: ['doubao-pro', 'glm-4', 'qwen-max'],
    promptTemplate: '请根据以下要求起草法律文书，要求：1）格式规范 2）逻辑严密 3）用语准确 4）符合实务'
  },
  'general': {
    name: '一般咨询',
    description: '日常法律咨询、问题解答',
    recommendedModels: ['doubao-lite', 'glm-4-flash', 'qwen-turbo'],
    promptTemplate: '请回答以下法律问题，要求：1）准确可靠 2）通俗易懂 3）实用可行'
  }
};
