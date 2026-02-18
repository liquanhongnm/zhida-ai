'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { CardDescription } from '@/components/ui/card';
import { ExpertConfig, ROLES, STANDARDS, FOCUSES } from '@/types';
import { User, Scale, Target } from 'lucide-react';

interface Step1ExpertProps {
  onSubmit: (config: ExpertConfig) => void;
}

export function Step1Expert({ onSubmit }: Step1ExpertProps) {
  const [role, setRole] = useState('');
  const [standard, setStandard] = useState('');
  const [focus, setFocus] = useState('');
  const [customDescription, setCustomDescription] = useState('');

  const handleSubmit = () => {
    if (!role || !standard || !focus) return;
    
    onSubmit({
      role: role === 'custom' && customDescription 
        ? customDescription 
        : ROLES.find(r => r.value === role)?.label || role,
      standard: STANDARDS.find(s => s.value === standard)?.label || standard,
      focus: FOCUSES.find(f => f.value === focus)?.label || focus,
      customDescription: role === 'custom' ? customDescription : undefined,
    });
  };

  const isValid = role && standard && focus && (role !== 'custom' || customDescription);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Step 1: 定义评审专家</h2>
        <CardDescription>
          告诉系统您希望以什么专业身份来评审AI的答案
        </CardDescription>
      </div>

      {/* Role Selection */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <User className="w-5 h-5 text-slate-600" />
          <Label className="text-lg font-semibold">选择您的身份</Label>
        </div>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-full h-14 text-base">
            <SelectValue placeholder="请选择评审身份..." />
          </SelectTrigger>
          <SelectContent>
            {ROLES.map((r) => (
              <SelectItem key={r.value} value={r.value} className="py-3">
                <div>
                  <div className="font-medium">{r.label}</div>
                  <div className="text-sm text-slate-500">{r.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        {role === 'custom' && (
          <Textarea
            placeholder="请描述您的自定义身份，例如：'具有10年经验的知识产权律师'"
            value={customDescription}
            onChange={(e) => setCustomDescription(e.target.value)}
            className="mt-3"
          />
        )}
      </div>

      {/* Standard Selection */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Scale className="w-5 h-5 text-slate-600" />
          <Label className="text-lg font-semibold">评审标准</Label>
        </div>
        <Select value={standard} onValueChange={setStandard}>
          <SelectTrigger className="w-full h-14 text-base">
            <SelectValue placeholder="请选择评审标准..." />
          </SelectTrigger>
          <SelectContent>
            {STANDARDS.map((s) => (
              <SelectItem key={s.value} value={s.value} className="py-3">
                <div>
                  <div className="font-medium">{s.label}</div>
                  <div className="text-sm text-slate-500">{s.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Focus Selection */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-slate-600" />
          <Label className="text-lg font-semibold">关注重点</Label>
        </div>
        <Select value={focus} onValueChange={setFocus}>
          <SelectTrigger className="w-full h-14 text-base">
            <SelectValue placeholder="请选择关注重点..." />
          </SelectTrigger>
          <SelectContent>
            {FOCUSES.map((f) => (
              <SelectItem key={f.value} value={f.value} className="py-3">
                <div>
                  <div className="font-medium">{f.label}</div>
                  <div className="text-sm text-slate-500">{f.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        disabled={!isValid}
        className="w-full h-14 text-lg"
      >
        下一步：输入问题
      </Button>
    </div>
  );
}
