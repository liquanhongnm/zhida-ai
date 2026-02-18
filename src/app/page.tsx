'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Step1Expert } from '@/components/Step1Expert';
import { Step2Question } from '@/components/Step2Question';
import { Step3Results } from '@/components/Step3Results';
import { ExpertConfig, QuestionData, ComparisonResult, Step } from '@/types';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [expert, setExpert] = useState<ExpertConfig | null>(null);
  const [questionData, setQuestionData] = useState<QuestionData | null>(null);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleExpertSubmit = (config: ExpertConfig) => {
    setExpert(config);
    setCurrentStep(2);
  };

  const handleQuestionSubmit = async (data: QuestionData) => {
    setQuestionData(data);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: data.content,
          expert,
          fileUrl: data.fileUrl,
          fileType: data.fileType,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setResult(result.data);
        setCurrentStep(3);
      } else {
        alert('处理失败：' + result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('请求失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setExpert(null);
    setQuestionData(null);
    setResult(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">智答AI</h1>
          <p className="text-slate-600">多模型智能对比，让AI答案一目了然</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((step, index) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    currentStep >= step
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {step}
                </div>
                {index < 2 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      currentStep > step ? 'bg-slate-900' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Labels */}
        <div className="flex justify-center mb-8 text-sm text-slate-600">
          <div className="flex space-x-12">
            <span className={currentStep === 1 ? 'font-semibold text-slate-900' : ''}>
              定义评审专家
            </span>
            <span className={currentStep === 2 ? 'font-semibold text-slate-900' : ''}>
              输入问题
            </span>
            <span className={currentStep === 3 ? 'font-semibold text-slate-900' : ''}>
              查看对比
            </span>
          </div>
        </div>

        {/* Step Content */}
        <Card className="shadow-lg">
          <CardContent className="p-8">
            {currentStep === 1 && <Step1Expert onSubmit={handleExpertSubmit} />}
            {currentStep === 2 && (
              <Step2Question
                onSubmit={handleQuestionSubmit}
                onBack={() => setCurrentStep(1)}
                loading={loading}
              />
            )}
            {currentStep === 3 && result && (
              <Step3Results result={result} onReset={handleReset} />
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-slate-500">
          <p>智答AI - 为律师、知识工作者打造的专业AI对比工具</p>
        </div>
      </div>
    </main>
  );
}
