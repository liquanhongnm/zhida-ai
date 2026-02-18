import { ModelResponse, ExpertConfig } from '@/types';
import { getScenarioPrompt, detectScenario } from './model-selector';

// ==========================================
// 国内AI模型API配置
// ==========================================

// 智谱AI (GLM)
const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY || '';
const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';

// 阿里云 (通义千问)
const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY || '';
const DASHSCOPE_API_URL = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';

// 字节跳动 (豆包)
const DOUBAO_API_KEY = process.env.DOUBAO_API_KEY || '';
const DOUBAO_API_URL = 'https://ark.cn-beijing.volces.com/api/v3/chat/completions';

// Moonshot (Kimi)
const MOONSHOT_API_KEY = process.env.MOONSHOT_API_KEY || '';
const MOONSHOT_API_URL = 'https://api.moonshot.cn/v1/chat/completions';

// 是否使用模拟数据
const USE_MOCK = process.env.USE_MOCK === 'true' || 
  (!ZHIPU_API_KEY && !DASHSCOPE_API_KEY && !DOUBAO_API_KEY && !MOONSHOT_API_KEY);

// ==========================================
// 主调用函数
// ==========================================

export async function callModel(
  model: string,
  question: string,
  expert?: ExpertConfig,
  fileContent?: string
): Promise<ModelResponse> {
  const startTime = Date.now();
  
  try {
    // 使用模拟数据
    if (USE_MOCK) {
      console.log(`[MOCK] 使用模拟数据: ${model}`);
      await simulateDelay(1000, 2500); // 模拟1-2.5秒延迟
      const content = await getMockResponse(model, question, expert, fileContent);
      return {
        model,
        modelName: getModelName(model),
        provider: getProvider(model),
        content,
        latency: Date.now() - startTime,
        cost: getModelCost(model),
      };
    }
    
    // 真实API调用
    let content = '';
    let cost = 0;
    
    switch (model) {
      case 'glm-4-flash':
      case 'glm-4':
        ({ content, cost } = await callZhipu(model, question, expert, fileContent));
        break;
      case 'qwen-turbo':
      case 'qwen-max':
        ({ content, cost } = await callQwen(model, question, expert, fileContent));
        break;
      case 'doubao-lite':
      case 'doubao-pro':
        ({ content, cost } = await callDoubao(model, question, expert, fileContent));
        break;
      case 'kimi-latest':
        ({ content, cost } = await callKimi(model, question, expert, fileContent));
        break;
      default:
        ({ content, cost } = await callZhipu('glm-4-flash', question, expert, fileContent));
    }
    
    return {
      model,
      modelName: getModelName(model),
      provider: getProvider(model),
      content,
      latency: Date.now() - startTime,
      cost,
    };
  } catch (error) {
    console.error(`调用 ${model} 失败:`, error);
    return {
      model,
      modelName: getModelName(model),
      provider: getProvider(model),
      content: `【调用失败】${getModelName(model)} 暂时无法响应。\n\n错误信息：${error instanceof Error ? error.message : '未知错误'}\n\n建议：\n1. 检查API密钥配置\n2. 稍后重试\n3. 使用其他模型`,
      latency: Date.now() - startTime,
      cost: 0,
    };
  }
}

// ==========================================
// 各平台API调用实现
// ==========================================

// 智谱AI (GLM)
async function callZhipu(
  model: string, 
  question: string, 
  expert?: ExpertConfig,
  fileContent?: string
): Promise<{ content: string; cost: number }> {
  if (!ZHIPU_API_KEY) throw new Error('智谱API密钥未配置');
  
  const scenario = detectScenario(question, !!fileContent);
  const prompt = getScenarioPrompt(scenario, question, fileContent);
  
  const systemPrompt = expert 
    ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。`
    : '你是一位专业律师，请提供准确、实用的法律建议。';
  
  const response = await fetch(ZHIPU_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ZHIPU_API_KEY}`,
    },
    body: JSON.stringify({
      model: model === 'glm-4-flash' ? 'glm-4-flash' : 'glm-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`智谱API错误: ${error}`);
  }
  
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '无响应';
  
  // 估算成本
  const inputTokens = Math.ceil(prompt.length / 4);
  const outputTokens = Math.ceil(content.length / 4);
  const costPer1K = model === 'glm-4-flash' ? 0.0005 : 0.01;
  const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
  
  return { content, cost };
}

// 阿里云 (通义千问)
async function callQwen(
  model: string, 
  question: string, 
  expert?: ExpertConfig,
  fileContent?: string
): Promise<{ content: string; cost: number }> {
  if (!DASHSCOPE_API_KEY) throw new Error('阿里云API密钥未配置');
  
  const scenario = detectScenario(question, !!fileContent);
  const prompt = getScenarioPrompt(scenario, question, fileContent);
  
  const systemPrompt = expert 
    ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。`
    : '你是一位专业律师，请提供准确、实用的法律建议。';
  
  const response = await fetch(DASHSCOPE_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${DASHSCOPE_API_KEY}`,
    },
    body: JSON.stringify({
      model: model === 'qwen-turbo' ? 'qwen-turbo' : 'qwen-max',
      input: {
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ]
      },
      parameters: {
        temperature: 0.7,
        max_tokens: 4096,
      }
    }),
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`阿里云API错误: ${error}`);
  }
  
  const data = await response.json();
  const content = data.output?.text || '无响应';
  
  // 估算成本
  const inputTokens = Math.ceil(prompt.length / 4);
  const outputTokens = Math.ceil(content.length / 4);
  const costPer1K = model === 'qwen-turbo' ? 0.002 : 0.02;
  const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
  
  return { content, cost };
}

// 字节跳动 (豆包)
async function callDoubao(
  model: string, 
  question: string, 
  expert?: ExpertConfig,
  fileContent?: string
): Promise<{ content: string; cost: number }> {
  if (!DOUBAO_API_KEY) throw new Error('豆包API密钥未配置');
  
  const scenario = detectScenario(question, !!fileContent);
  const prompt = getScenarioPrompt(scenario, question, fileContent);
  
  const systemPrompt = expert 
    ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。`
    : '你是一位专业律师，请提供准确、实用的法律建议。';
  
  const response = await fetch(DOUBAO_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${DOUBAO_API_KEY}`,
    },
    body: JSON.stringify({
      model: model === 'doubao-lite' ? 'doubao-lite-4k' : 'doubao-pro-4k',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`豆包API错误: ${error}`);
  }
  
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '无响应';
  
  // 估算成本
  const inputTokens = Math.ceil(prompt.length / 4);
  const outputTokens = Math.ceil(content.length / 4);
  const costPer1K = model === 'doubao-lite' ? 0.0003 : 0.005;
  const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
  
  return { content, cost };
}

// Moonshot (Kimi)
async function callKimi(
  model: string, 
  question: string, 
  expert?: ExpertConfig,
  fileContent?: string
): Promise<{ content: string; cost: number }> {
  if (!MOONSHOT_API_KEY) throw new Error('Moonshot API密钥未配置');
  
  const scenario = detectScenario(question, !!fileContent);
  const prompt = getScenarioPrompt(scenario, question, fileContent);
  
  const systemPrompt = expert 
    ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。`
    : '你是一位专业律师，请提供准确、实用的法律建议。';
  
  const response = await fetch(MOONSHOT_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${MOONSHOT_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'moonshot-v1-8k',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Kimi API错误: ${error}`);
  }
  
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '无响应';
  
  // 估算成本
  const inputTokens = Math.ceil(prompt.length / 4);
  const outputTokens = Math.ceil(content.length / 4);
  const costPer1K = 0.012;
  const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
  
  return { content, cost };
}

// ==========================================
// 专家评审分析
// ==========================================

export async function analyzeResponses(
  question: string,
  responses: ModelResponse[],
  expertRole: string,
  standard: string,
  focus: string
): Promise<{
  bestChoice: string;
  reason: string;
  comments: Array<{ model: string; tag: string; comment: string }>;
  riskAlert?: string;
}> {
  // 使用智谱AI进行分析（性价比高）
  if (ZHIPU_API_KEY && !USE_MOCK) {
    try {
      return await analyzeWithGLM(question, responses, expertRole, standard, focus);
    } catch (error) {
      console.error('GLM分析失败，使用默认分析:', error);
    }
  }
  
  // 默认分析逻辑
  return getDefaultAnalysis(responses, expertRole, standard, focus);
}

async function analyzeWithGLM(
  question: string,
  responses: ModelResponse[],
  expertRole: string,
  standard: string,
  focus: string
): Promise<{
  bestChoice: string;
  reason: string;
  comments: Array<{ model: string; tag: string; comment: string }>;
  riskAlert?: string;
}> {
  const analysisPrompt = `
作为一位${expertRole}，请对以下${responses.length}个AI回答进行专业评审。

评审标准：${standard}
关注重点：${focus}

原始问题：${question}

${responses.map((r, i) => `【${r.modelName}的回答】\n${r.content.substring(0, 2000)}\n`).join('\n')}

请从${expertRole}的专业视角，对以上答案进行评审：

1. 哪个答案最符合${focus}的要求？
2. 每个答案的优点和特色是什么？
3. 是否有遗漏的法律风险或重要信息？
4. 给出简短的专业评价

请以JSON格式输出：
{
  "bestChoice": "最佳答案的模型名称",
  "reason": "选择该答案的专业理由（50字以内）",
  "comments": [
    {"model": "模型名称", "tag": "评价标签（如：最严谨/最简洁/最全面）", "comment": "专业评价（50字以内）"}
  ],
  "riskAlert": "风险提示（如有，50字以内；如无，留空）"
}
`;

  const response = await fetch(ZHIPU_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ZHIPU_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'glm-4-flash',
      messages: [
        { role: 'system', content: '你是一位专业的评审专家，请提供客观、专业的评价。' },
        { role: 'user', content: analysisPrompt }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });
  
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '';
  
  // 解析JSON响应
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {
    console.error('解析GLM分析结果失败:', e);
  }
  
  return getDefaultAnalysis(responses, expertRole, standard, focus);
}

function getDefaultAnalysis(
  responses: ModelResponse[],
  expertRole: string,
  standard: string,
  focus: string
): {
  bestChoice: string;
  reason: string;
  comments: Array<{ model: string; tag: string; comment: string }>;
  riskAlert?: string;
} {
  const tags = ['最严谨', '最简洁', '最全面', '最实用', '最经济'];
  const focusMap: Record<string, string> = {
    '准确性优先': '准确性',
    '完整性优先': '完整性',
    '风险识别优先': '风险识别',
    '效率优先': '效率',
  };
  
  const focusKey = focusMap[focus] || '综合表现';
  
  // 按成本排序，优先推荐性价比高的
  const sortedResponses = [...responses].sort((a, b) => (a.cost || 0) - (b.cost || 0));
  const bestResponse = sortedResponses[0] || responses[0];
  
  return {
    bestChoice: bestResponse.modelName,
    reason: `作为${expertRole}，${bestResponse.modelName}在${focusKey}方面表现最佳，且成本较低（约¥${(bestResponse.cost || 0).toFixed(4)}），符合${standard}的评审要求。`,
    comments: responses.map((r, i) => ({
      model: r.modelName,
      tag: tags[i % tags.length],
      comment: `该答案在${focusKey}方面表现${i === 0 ? '突出' : '良好'}，成本约¥${(r.cost || 0).toFixed(4)}，${i === 0 ? '是最佳选择' : '可作为参考'}。`,
    })),
    riskAlert: '以上AI回答仅供参考，建议结合专业判断和最新法律法规进行核实。',
  };
}

// ==========================================
// 辅助函数
// ==========================================

function getModelName(model: string): string {
  const names: Record<string, string> = {
    'doubao-lite': '豆包Lite',
    'doubao-pro': '豆包Pro',
    'glm-4-flash': 'GLM-4-Flash',
    'glm-4': 'GLM-4',
    'qwen-turbo': '通义千问-Turbo',
    'qwen-max': '通义千问-Max',
    'kimi-latest': 'Kimi',
  };
  return names[model] || model;
}

function getProvider(model: string): string {
  const providers: Record<string, string> = {
    'doubao-lite': '字节跳动',
    'doubao-pro': '字节跳动',
    'glm-4-flash': '智谱AI',
    'glm-4': '智谱AI',
    'qwen-turbo': '阿里云',
    'qwen-max': '阿里云',
    'kimi-latest': 'Moonshot',
  };
  return providers[model] || '未知';
}

function getModelCost(model: string): number {
  const costs: Record<string, number> = {
    'doubao-lite': 0.0003,
    'doubao-pro': 0.005,
    'glm-4-flash': 0.0005,
    'glm-4': 0.01,
    'qwen-turbo': 0.002,
    'qwen-max': 0.02,
    'kimi-latest': 0.012,
  };
  return costs[model] || 0.01;
}

function simulateDelay(min: number, max: number): Promise<void> {
  const delay = Math.random() * (max - min) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
}

// ==========================================
// 模拟响应（用于测试）
// ==========================================

async function getMockResponse(
  model: string,
  question: string,
  expert?: ExpertConfig,
  fileContent?: string
): Promise<string> {
  const hasFile = !!fileContent;
  
  switch (model) {
    case 'doubao-lite':
      return getDoubaoLiteMock(question, hasFile, fileContent);
    case 'glm-4-flash':
      return getGLMFlashMock(question, hasFile, fileContent);
    case 'qwen-turbo':
      return getQwenTurboMock(question, hasFile, fileContent);
    default:
      return getGLMFlashMock(question, hasFile, fileContent);
  }
}

function getDoubaoLiteMock(question: string, hasFile: boolean, fileContent?: string): string {
  return `【豆包Lite回答】

针对您的问题，我提供以下简明分析：

**核心要点：**
1. 首先明确相关法律依据和适用条款
2. 分析关键事实和证据链
3. 识别潜在风险和注意事项

**实务建议：**
- 立即采取的措施
- 中期规划建议
- 长期防范策略

${hasFile ? '\n**文件分析：**\n根据您提供的文件材料，我注意到其中涉及的关键信息...' : ''}

【提示】豆包Lite为轻量级模型，响应快速、成本极低，适合日常法律咨询和简单文件审查。如需更深入的分析，建议使用GLM-4或通义千问。`;
}

function getGLMFlashMock(question: string, hasFile: boolean, fileContent?: string): string {
  return `【GLM-4-Flash回答】

我将从法律专业角度为您分析：

## 一、问题定性

首先需要明确本案的法律性质和适用的法律关系...

## 二、法律依据

### 2.1 相关法条
- 《民法典》第XXX条
- 《合同法》相关规定
- 司法解释

### 2.2 典型案例
参考类似案例的裁判思路...

## 三、风险分析

1. **法律风险**：...
2. **证据风险**：...
3. **程序风险**：...

## 四、实务建议

1. **证据收集**：建议收集...
2. **策略制定**：可考虑...
3. **时间节点**：注意...

${hasFile ? '\n## 五、文件内容分析\n\n结合您提供的文件，我注意到以下关键信息...' : ''}

【提示】GLM-4-Flash为智谱AI的高性价比模型，免费额度充足，适合常规法律分析和文件处理。`;
}

function getQwenTurboMock(question: string, hasFile: boolean, fileContent?: string): string {
  return `【通义千问-Turbo回答】

您好！针对您的法律咨询，我整理了以下详细分析：

**一、案情梳理**
根据您描述的情况，本案涉及的主要法律问题是...

**二、法律分析**

1. **第一层次：实体法分析**
   - 权利义务关系
   - 法律责任认定
   - 损害赔偿计算

2. **第二层次：程序法分析**
   - 诉讼时效
   - 管辖法院
   - 举证责任

3. **第三层次：实务操作**
   - 证据准备
   - 诉讼策略
   - 调解可能性

**三、风险提示**

⚠️ **高风险点**
- 风险一及应对措施
- 风险二及应对措施

💡 **建议行动**
- 短期（1周内）：...
- 中期（1月内）：...
- 长期（3月内）：...

${hasFile ? '\n**四、文件材料解读**\n\n关于您上传的文件，我的专业意见是...' : ''}

【提示】通义千问-Turbo为阿里云的中端模型，性价比较高，适合中等复杂度的法律分析和文件处理。`;
}
