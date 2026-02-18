import { MODELS, USAGE_SCENARIOS } from '@/types';

// 智能模型推荐 - 针对律师文件处理场景优化
export function recommendModels(
  question: string,
  hasFile: boolean,
  fileType?: string,
  fileSize?: number,
  userTier: 'free' | 'pro' = 'free'
): string[] {
  const lowerQ = question.toLowerCase();
  
  // 1. 根据文件类型和大小推荐
  if (hasFile && fileType) {
    // PDF文件 - 可能是合同、法律文书
    if (fileType.includes('pdf')) {
      // 大文件（>5MB）- 需要长文本模型
      if (fileSize && fileSize > 5 * 1024 * 1024) {
        return userTier === 'pro' 
          ? ['kimi-latest', 'qwen-turbo', 'glm-4-flash'] // Pro用户可用Kimi
          : ['qwen-turbo', 'glm-4-flash', 'doubao-lite']; // 免费用户使用高性价比模型
      }
      // 普通PDF - 合同审查场景
      return ['glm-4-flash', 'qwen-turbo', 'doubao-lite'];
    }
    
    // Word文档 - 合同、文书
    if (fileType.includes('word') || fileType.includes('document')) {
      return ['glm-4-flash', 'doubao-lite', 'qwen-turbo'];
    }
    
    // 图片 - 可能是扫描件、证据
    if (fileType.includes('image')) {
      return ['qwen-turbo', 'glm-4-flash', 'doubao-lite'];
    }
  }
  
  // 2. 根据问题类型推荐
  
  // 合同审查相关
  if (lowerQ.includes('合同') || lowerQ.includes('审查') || lowerQ.includes('条款') || 
      lowerQ.includes('违约') || lowerQ.includes('风险')) {
    return ['glm-4-flash', 'qwen-turbo', 'doubao-lite'];
  }
  
  // 法律研究相关
  if (lowerQ.includes('法条') || lowerQ.includes('案例') || lowerQ.includes('判例') ||
      lowerQ.includes('司法解释') || lowerQ.includes('学理')) {
    return userTier === 'pro'
      ? ['glm-4', 'qwen-max', 'doubao-pro']
      : ['glm-4-flash', 'qwen-turbo', 'doubao-lite'];
  }
  
  // 文书起草相关
  if (lowerQ.includes('起草') || lowerQ.includes('撰写') || lowerQ.includes('律师函') ||
      lowerQ.includes('起诉状') || lowerQ.includes('答辩状')) {
    return userTier === 'pro'
      ? ['doubao-pro', 'glm-4', 'qwen-max']
      : ['doubao-lite', 'glm-4-flash', 'qwen-turbo'];
  }
  
  // 证据/文档分析
  if (lowerQ.includes('证据') || lowerQ.includes('分析') || lowerQ.includes('材料') ||
      lowerQ.includes('事实')) {
    return ['qwen-turbo', 'glm-4-flash', 'doubao-lite'];
  }
  
  // 劳动纠纷
  if (lowerQ.includes('劳动') || lowerQ.includes('仲裁') || lowerQ.includes('工伤') ||
      lowerQ.includes('辞退') || lowerQ.includes('赔偿')) {
    return ['glm-4-flash', 'doubao-lite', 'qwen-turbo'];
  }
  
  // 婚姻家事
  if (lowerQ.includes('离婚') || lowerQ.includes('财产分割') || lowerQ.includes('抚养权') ||
      lowerQ.includes('继承')) {
    return ['glm-4-flash', 'qwen-turbo', 'doubao-lite'];
  }
  
  // 公司/商事
  if (lowerQ.includes('公司') || lowerQ.includes('股权') || lowerQ.includes('股东') ||
      lowerQ.includes('并购') || lowerQ.includes('投资')) {
    return userTier === 'pro'
      ? ['glm-4', 'doubao-pro', 'qwen-max']
      : ['glm-4-flash', 'doubao-lite', 'qwen-turbo'];
  }
  
  // 3. 默认推荐（高性价比组合）
  return ['glm-4-flash', 'doubao-lite', 'qwen-turbo'];
}

// 获取模型显示名称
export function getModelDisplayName(modelId: string): string {
  return MODELS[modelId as keyof typeof MODELS]?.name || modelId;
}

// 获取模型颜色
export function getModelColor(modelId: string): string {
  return MODELS[modelId as keyof typeof MODELS]?.color || 'bg-gray-500';
}

// 获取模型成本
export function getModelCost(modelId: string): number {
  return MODELS[modelId as keyof typeof MODELS]?.costPer1K || 0.01;
}

// 计算预估成本
export function estimateCost(modelIds: string[], inputTokens: number = 1000, outputTokens: number = 2000): number {
  let totalCost = 0;
  for (const modelId of modelIds) {
    const costPer1K = getModelCost(modelId);
    // 假设输入和输出各占一半
    totalCost += (inputTokens / 1000) * costPer1K + (outputTokens / 1000) * costPer1K * 2;
  }
  return totalCost;
}

// 获取推荐原因
export function getRecommendationReason(
  modelId: string, 
  question: string, 
  hasFile: boolean,
  fileType?: string
): string {
  const model = MODELS[modelId as keyof typeof MODELS];
  if (!model) return '';
  
  const reasons: string[] = [];
  
  // 成本原因
  if (model.costPer1K < 0.001) {
    reasons.push('成本极低');
  } else if (model.costPer1K < 0.005) {
    reasons.push('性价比高');
  }
  
  // 功能原因
  if (hasFile && fileType?.includes('pdf') && model.maxTokens > 8000) {
    reasons.push('适合长文档');
  }
  
  if (question.includes('合同') && model.features.includes('法律场景优化')) {
    reasons.push('法律场景优化');
  }
  
  if (model.features.includes('速度快')) {
    reasons.push('响应快速');
  }
  
  if (model.features.includes('中文理解好')) {
    reasons.push('中文理解强');
  }
  
  return reasons.slice(0, 2).join('、') || '综合推荐';
}

// 获取使用场景
export function detectScenario(question: string, hasFile: boolean): string {
  const lowerQ = question.toLowerCase();
  
  if (lowerQ.includes('合同') && (lowerQ.includes('审查') || lowerQ.includes('审核'))) {
    return 'contract_review';
  }
  
  if (lowerQ.includes('法条') || lowerQ.includes('案例') || lowerQ.includes('研究')) {
    return 'legal_research';
  }
  
  if (hasFile && (lowerQ.includes('分析') || lowerQ.includes('材料'))) {
    return 'document_analysis';
  }
  
  if (lowerQ.includes('起草') || lowerQ.includes('撰写')) {
    return 'legal_writing';
  }
  
  return 'general';
}

// 获取场景提示词模板
export function getScenarioPrompt(scenarioKey: string, userContent: string, fileContent?: string): string {
  const scenario = USAGE_SCENARIOS[scenarioKey as keyof typeof USAGE_SCENARIOS];
  if (!scenario) return userContent;
  
  const content = fileContent 
    ? `${userContent}\n\n文档内容：\n${fileContent.substring(0, 10000)}` // 限制文件内容长度
    : userContent;
  
  return `${scenario.promptTemplate}\n\n${content}`;
}
