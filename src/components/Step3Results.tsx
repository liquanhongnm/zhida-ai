'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ComparisonResult, ModelResponse, AnalysisComment } from '@/types';
import { 
  generateWordContent, 
  generateMarkdownContent,
  downloadTextFile,
  downloadMarkdownFile 
} from '@/lib/document-export';
import { 
  RotateCcw, 
  Download, 
  FileText, 
  Trophy, 
  Sparkles,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Wallet
} from 'lucide-react';

interface Step3ResultsProps {
  result: ComparisonResult;
  onReset: () => void;
}

export function Step3Results({ result, onReset }: Step3ResultsProps) {
  const [activeTab, setActiveTab] = useState('comparison');
  const { question, expert, responses, analysis, createdAt, fileInfo } = result;

  // 计算总成本
  const totalCost = responses.reduce((sum, r) => sum + (r.cost || 0), 0);

  const handleExportWord = () => {
    const content = generateWordContent(result);
    const filename = `智答AI报告_${new Date().toISOString().split('T')[0]}.txt`;
    downloadTextFile(content, filename);
  };

  const handleExportMarkdown = () => {
    const content = generateMarkdownContent(result);
    const filename = `智答AI报告_${new Date().toISOString().split('T')[0]}.md`;
    downloadMarkdownFile(content, filename);
  };

  const getModelColor = (modelName: string): string => {
    const colors: Record<string, string> = {
      '豆包Lite': 'bg-blue-500',
      '豆包Pro': 'bg-blue-600',
      'GLM-4-Flash': 'bg-purple-500',
      'GLM-4': 'bg-purple-600',
      '通义千问-Turbo': 'bg-orange-500',
      '通义千问-Max': 'bg-orange-600',
      'Kimi': 'bg-green-500',
    };
    return colors[modelName] || 'bg-slate-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Step 3: 对比结果</h2>
          <p className="text-slate-600">
            基于 <span className="font-semibold">{expert.role}</span> 的专业评审
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleExportWord} className="flex items-center">
            <FileText className="w-4 h-4 mr-2" />
            导出Word
          </Button>
          <Button variant="outline" onClick={handleExportMarkdown} className="flex items-center">
            <Download className="w-4 h-4 mr-2" />
            导出Markdown
          </Button>
        </div>
      </div>

      {/* Cost Info */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Wallet className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800">
                  本次分析成本：¥{totalCost.toFixed(4)}
                </p>
                <p className="text-sm text-green-600">
                  使用国内高性价比AI模型，成本极低
                </p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-700 border-green-300">
              经济实用
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Best Choice Banner */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                🏆 最佳答案：{analysis.bestChoice}
              </h3>
              <p className="text-slate-700">{analysis.reason}</p>
              <div className="flex items-center mt-3 text-sm text-slate-500">
                <Sparkles className="w-4 h-4 mr-1" />
                <span>评审标准：{expert.standard} | 关注重点：{expert.focus}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Alert */}
      {analysis.riskAlert && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <p className="font-medium text-amber-800">⚠️ 风险提示</p>
                <p className="text-sm text-amber-700">{analysis.riskAlert}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="comparison">三模型对比</TabsTrigger>
          <TabsTrigger value="analysis">专家评审</TabsTrigger>
        </TabsList>

        <TabsContent value="comparison" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {responses.map((response, index) => (
              <ModelCard 
                key={response.model} 
                response={response} 
                comment={analysis.comments[index]}
                isBest={analysis.bestChoice === response.modelName}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="mt-4">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">各模型表现评价</h3>
                <div className="space-y-4">
                  {analysis.comments.map((comment, index) => (
                    <div 
                      key={comment.model} 
                      className={`p-4 rounded-lg border ${
                        analysis.bestChoice === comment.model 
                          ? 'bg-amber-50 border-amber-200' 
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${getModelColor(comment.model)}`} />
                          <span className="font-semibold">{comment.model}</span>
                        </div>
                        <Badge variant={analysis.bestChoice === comment.model ? "default" : "secondary"}>
                          {comment.tag}
                        </Badge>
                      </div>
                      <p className="text-slate-700">{comment.comment}</p>
                      {analysis.bestChoice === comment.model && (
                        <div className="flex items-center mt-2 text-amber-600 text-sm">
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          <span>推荐选择</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t">
                <h3 className="text-lg font-semibold mb-2">评审配置</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-slate-500">评审身份</span>
                    <p className="font-medium">{expert.role}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">评审标准</span>
                    <p className="font-medium">{expert.standard}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">关注重点</span>
                    <p className="font-medium">{expert.focus}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Question Summary */}
      <Card className="bg-slate-50">
        <CardContent className="p-4">
          <h4 className="font-semibold text-slate-700 mb-2">原始问题</h4>
          <p className="text-slate-600">{question}</p>
          {fileInfo && (
            <div className="mt-3 pt-3 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                附件：{fileInfo.name} ({(fileInfo.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex space-x-4 pt-4">
        <Button
          variant="outline"
          onClick={onReset}
          className="flex-1 h-14 text-lg"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          开始新的对比
        </Button>
      </div>
    </div>
  );
}

// Model Card Component
function ModelCard({ 
  response, 
  comment,
  isBest 
}: { 
  response: ModelResponse; 
  comment: AnalysisComment;
  isBest: boolean;
}) {
  const getModelColor = (modelName: string): string => {
    const colors: Record<string, string> = {
      '豆包Lite': 'bg-blue-500',
      '豆包Pro': 'bg-blue-600',
      'GLM-4-Flash': 'bg-purple-500',
      'GLM-4': 'bg-purple-600',
      '通义千问-Turbo': 'bg-orange-500',
      '通义千问-Max': 'bg-orange-600',
      'Kimi': 'bg-green-500',
    };
    return colors[modelName] || 'bg-slate-500';
  };

  return (
    <Card className={`h-full ${isBest ? 'ring-2 ring-amber-500' : ''}`}>
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${getModelColor(response.modelName)}`} />
            <div>
              <span className="font-bold">{response.modelName}</span>
              <p className="text-xs text-slate-500">{response.provider}</p>
            </div>
          </div>
          {isBest && (
            <Badge className="bg-amber-500">
              <Trophy className="w-3 h-3 mr-1" />
              最佳
            </Badge>
          )}
        </div>

        {/* Tag */}
        <Badge variant="secondary" className="mb-3">
          {comment.tag}
        </Badge>

        {/* Content */}
        <div className="prose prose-sm max-w-none">
          <div className="whitespace-pre-wrap text-sm text-slate-700 max-h-[400px] overflow-y-auto">
            {response.content}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-3 pt-3 border-t space-y-1">
          {response.latency && (
            <div className="flex items-center text-xs text-slate-500">
              <Clock className="w-3 h-3 mr-1" />
              <span>响应时间：{(response.latency / 1000).toFixed(1)}s</span>
            </div>
          )}
          {response.cost !== undefined && (
            <div className="flex items-center text-xs text-green-600">
              <Wallet className="w-3 h-3 mr-1" />
              <span>成本：¥{response.cost.toFixed(4)}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
