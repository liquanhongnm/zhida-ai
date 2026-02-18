'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QuestionData } from '@/types';
import { Upload, FileText, X, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { parseFile, validateFile, formatFileSize, getFileIcon, readFileAsDataURL } from '@/lib/file-parser';

interface Step2QuestionProps {
  onSubmit: (data: QuestionData) => void;
  onBack: () => void;
  loading: boolean;
}

export function Step2Question({ onSubmit, onBack, loading }: Step2QuestionProps) {
  const [question, setQuestion] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string>('');
  const [fileContent, setFileContent] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [parseError, setParseError] = useState<string>('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      await handleFile(droppedFile);
    }
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      await handleFile(selectedFile);
    }
  };

  const handleFile = async (selectedFile: File) => {
    setParseError('');
    
    // 验证文件
    const validation = validateFile(selectedFile);
    if (!validation.valid) {
      setParseError(validation.error || '文件验证失败');
      return;
    }
    
    setFile(selectedFile);
    
    // 如果是图片，生成预览
    if (selectedFile.type.includes('image')) {
      try {
        const dataUrl = await readFileAsDataURL(selectedFile);
        setFilePreview(dataUrl);
      } catch (e) {
        console.error('图片预览失败:', e);
      }
    }
    
    // 解析文件内容
    try {
      const parsed = await parseFile(selectedFile);
      setFileContent(parsed.text);
    } catch (e) {
      console.error('文件解析失败:', e);
      setParseError('文件解析失败，但您仍可使用文件名进行提问');
    }
  };

  const removeFile = () => {
    setFile(null);
    setFilePreview('');
    setFileContent('');
    setParseError('');
  };

  const handleSubmit = () => {
    if (!question.trim()) return;

    onSubmit({
      content: question,
      fileName: file?.name,
      fileType: file?.type,
      fileUrl: file ? URL.createObjectURL(file) : undefined,
      fileContent: fileContent || undefined,
    });
  };

  const isValid = question.trim().length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Step 2: 输入您的问题</h2>
        <CardDescription>
          支持上传PDF、Word、图片等法律文件，AI将自动分析并推荐最适合的模型
        </CardDescription>
      </div>

      {/* Question Input */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-lg font-semibold">问题描述</Label>
          <Badge variant="secondary" className="text-xs">
            <Sparkles className="w-3 h-3 mr-1" />
            AI智能推荐高性价比模型
          </Badge>
        </div>
        <Textarea
          placeholder="请描述您的问题，例如：\n• 请审查这份合同的风险条款\n• 分析这个案件的法律适用\n• 起草一份律师函\n• 解读这份证据材料"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="min-h-[120px] text-base resize-none"
        />
        <p className="text-sm text-slate-500">
          提示：问题越具体，AI的回答质量越高。如涉及文件，请先上传文件。
        </p>
      </div>

      {/* File Upload */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-lg font-semibold">上传法律文件（可选）</Label>
          <span className="text-xs text-slate-500">支持PDF、Word、图片</span>
        </div>
        
        {!file ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
              isDragging
                ? 'border-slate-900 bg-slate-50'
                : 'border-slate-300 hover:border-slate-400'
            }`}
          >
            <input
              type="file"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
              accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-600 font-medium mb-1">
                点击或拖拽上传文件
              </p>
              <p className="text-sm text-slate-500">
                PDF最大20MB · Word最大10MB · 图片最大10MB
              </p>
            </label>
          </div>
        ) : (
          <div className="border rounded-lg p-4 bg-slate-50">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="text-2xl">{getFileIcon(file.type)}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 truncate">{file.name}</p>
                  <p className="text-sm text-slate-500">
                    {formatFileSize(file.size)} · {file.type.split('/')[1]?.toUpperCase() || '文件'}
                  </p>
                  
                  {/* 图片预览 */}
                  {filePreview && (
                    <div className="mt-3">
                      <img 
                        src={filePreview} 
                        alt="预览" 
                        className="max-h-32 rounded border"
                      />
                    </div>
                  )}
                  
                  {/* 解析错误提示 */}
                  {parseError && (
                    <div className="mt-2 flex items-start space-x-1 text-amber-600 text-sm">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{parseError}</span>
                    </div>
                  )}
                  
                  {/* 文件内容预览 */}
                  {fileContent && !parseError && (
                    <div className="mt-2 p-2 bg-white rounded border text-sm text-slate-600 max-h-24 overflow-y-auto">
                      <p className="font-medium text-xs text-slate-400 mb-1">文件内容预览：</p>
                      {fileContent.substring(0, 200)}...
                    </div>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={removeFile}
                className="text-slate-500 hover:text-red-500"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        )}
        
        {/* 文件处理说明 */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
          <p className="font-medium mb-1">💡 文件处理说明</p>
          <ul className="space-y-1 text-xs">
            <li>• PDF/Word文件：AI将提取文本内容进行分析</li>
            <li>• 图片文件：支持扫描件、证据照片等（需OCR识别）</li>
            <li>• 大文件（&gt;5MB）：自动推荐使用长文本模型</li>
          </ul>
        </div>
      </div>

      {/* Cost Estimate */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-green-800">预估成本</p>
            <p className="text-sm text-green-600">
              使用高性价比国内模型，单次对比约 ¥0.001-0.01
            </p>
          </div>
          <Badge variant="outline" className="border-green-300 text-green-700">
            成本极低
          </Badge>
        </div>
        <div className="mt-2 text-xs text-green-600 space-y-1">
          <p>• 豆包Lite：几乎免费（¥0.0003/千token）</p>
          <p>• GLM-4-Flash：免费额度充足（¥0.0005/千token）</p>
          <p>• 通义千问-Turbo：性价比高（¥0.002/千token）</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4 pt-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 h-14 text-lg"
          disabled={loading}
        >
          返回上一步
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={!isValid || loading}
          className="flex-1 h-14 text-lg"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              AI分析中...
            </>
          ) : (
            '获取AI对比分析'
          )}
        </Button>
      </div>
    </div>
  );
}
