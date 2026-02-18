import { NextResponse } from 'next/server';
import { recommendModels, getRecommendationReason } from '@/lib/model-selector';
import { callModel, analyzeResponses } from '@/lib/ai-clients';

export async function POST(req: Request) {
  try {
    const { question, expert, fileUrl, fileType, fileContent, fileSize } = await req.json();
    
    if (!question || !expert) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }
    
    // 1. 智能推荐模型（默认免费版，使用高性价比模型）
    const models = recommendModels(question, !!fileUrl, fileType, fileSize, 'free');
    
    // 2. 并行调用3个模型
    const responses = await Promise.all(
      models.map(async (model) => {
        try {
          return await callModel(model, question, expert, fileContent);
        } catch (error) {
          console.error(`Model ${model} failed:`, error);
          return {
            model,
            modelName: getModelName(model),
            provider: getProvider(model),
            content: `【调用失败】该模型暂时无法响应，请稍后重试。\n\n建议：\n1. 检查API密钥配置\n2. 使用其他模型\n3. 联系技术支持`,
            latency: 0,
            cost: 0,
          };
        }
      })
    );
    
    // 3. 专家评审分析
    const analysis = await analyzeResponses(
      question,
      responses,
      expert.role,
      expert.standard,
      expert.focus
    );
    
    // 4. 计算总成本
    const totalCost = responses.reduce((sum, r) => sum + (r.cost || 0), 0);
    
    return NextResponse.json({
      success: true,
      data: {
        question,
        expert,
        responses,
        analysis,
        totalCost,
        createdAt: new Date().toISOString(),
        fileInfo: fileUrl ? {
          name: fileUrl.split('/').pop() || '文件',
          type: fileType,
          size: fileSize || 0,
        } : undefined,
      },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: '处理请求时出错' },
      { status: 500 }
    );
  }
}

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
