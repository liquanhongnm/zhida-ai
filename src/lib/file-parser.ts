// 文件解析工具 - 支持PDF、Word、图片等格式

export interface ParsedFile {
  text: string;
  metadata: {
    name: string;
    type: string;
    size: number;
    pageCount?: number;
  };
}

// 支持的文件类型
export const SUPPORTED_TYPES = [
  { mime: 'application/pdf', ext: '.pdf', name: 'PDF文档', maxSize: 20 * 1024 * 1024 },
  { mime: 'application/msword', ext: '.doc', name: 'Word文档', maxSize: 10 * 1024 * 1024 },
  { mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', ext: '.docx', name: 'Word文档', maxSize: 10 * 1024 * 1024 },
  { mime: 'text/plain', ext: '.txt', name: '文本文件', maxSize: 5 * 1024 * 1024 },
  { mime: 'image/jpeg', ext: '.jpg', name: 'JPEG图片', maxSize: 10 * 1024 * 1024 },
  { mime: 'image/png', ext: '.png', name: 'PNG图片', maxSize: 10 * 1024 * 1024 },
];

// 验证文件
export function validateFile(file: File): { valid: boolean; error?: string } {
  // 检查文件类型
  const supportedType = SUPPORTED_TYPES.find(t => t.mime === file.type);
  if (!supportedType) {
    return { 
      valid: false, 
      error: `不支持的文件类型：${file.type}。请上传PDF、Word、TXT或图片文件。` 
    };
  }
  
  // 检查文件大小
  if (file.size > supportedType.maxSize) {
    const maxSizeMB = supportedType.maxSize / 1024 / 1024;
    return { 
      valid: false, 
      error: `文件大小超过限制：${supportedType.name}最大支持${maxSizeMB}MB` 
    };
  }
  
  return { valid: true };
}

// 解析文件（前端简易版）
export async function parseFile(file: File): Promise<ParsedFile> {
  const validation = validateFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  
  // 根据文件类型选择解析方式
  if (file.type.includes('pdf')) {
    return parsePDF(file);
  } else if (file.type.includes('word') || file.type.includes('document')) {
    return parseWord(file);
  } else if (file.type.includes('text')) {
    return parseText(file);
  } else if (file.type.includes('image')) {
    return parseImage(file);
  }
  
  throw new Error('不支持的文件类型');
}

// 解析PDF文件
async function parsePDF(file: File): Promise<ParsedFile> {
  // 实际项目中使用PDF.js等库解析
  // 这里返回模拟数据
  const text = await readFileAsText(file);
  
  return {
    text: `[PDF文件内容]\n文件名：${file.name}\n文件大小：${(file.size / 1024 / 1024).toFixed(2)}MB\n\n由于PDF解析需要后端服务支持，当前仅展示文件信息。\n\n在实际部署中，将使用以下方案：\n1. 阿里云文档智能（DocMind）\n2. 腾讯云智能文档解析\n3. 或开源方案PDF.js + Tesseract OCR\n\n文件内容预览（前500字符）：\n${text.substring(0, 500)}...`,
    metadata: {
      name: file.name,
      type: file.type,
      size: file.size,
      pageCount: undefined, // 需要实际解析
    },
  };
}

// 解析Word文件
async function parseWord(file: File): Promise<ParsedFile> {
  const text = await readFileAsText(file);
  
  return {
    text: `[Word文件内容]\n文件名：${file.name}\n文件大小：${(file.size / 1024).toFixed(2)}KB\n\n由于Word解析需要后端服务支持，当前仅展示文件信息。\n\n在实际部署中，将使用以下方案：\n1. Mammoth.js（前端解析）\n2. 阿里云/腾讯云文档解析服务\n3. 或后端使用Python docx库\n\n文件内容预览（前500字符）：\n${text.substring(0, 500)}...`,
    metadata: {
      name: file.name,
      type: file.type,
      size: file.size,
    },
  };
}

// 解析文本文件
async function parseText(file: File): Promise<ParsedFile> {
  const text = await readFileAsText(file);
  
  return {
    text: text.substring(0, 10000), // 限制长度
    metadata: {
      name: file.name,
      type: file.type,
      size: file.size,
    },
  };
}

// 解析图片文件（OCR）
async function parseImage(file: File): Promise<ParsedFile> {
  return {
    text: `[图片文件]\n文件名：${file.name}\n文件大小：${(file.size / 1024).toFixed(2)}KB\n\n由于图片OCR需要后端服务支持，当前仅展示文件信息。\n\n在实际部署中，将使用以下方案：\n1. 阿里云文字识别（OCR）\n2. 腾讯云智能结构化识别\n3. 或开源方案Tesseract.js\n\n图片预览：可查看原图`,
    metadata: {
      name: file.name,
      type: file.type,
      size: file.size,
    },
  };
}

// 读取文件为文本
function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string || '');
    reader.onerror = (e) => reject(e);
    reader.readAsText(file);
  });
}

// 读取文件为DataURL（用于图片预览）
export function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string || '');
    reader.onerror = (e) => reject(e);
    reader.readAsDataURL(file);
  });
}

// 获取文件图标
export function getFileIcon(fileType: string): string {
  if (fileType.includes('pdf')) return '📄';
  if (fileType.includes('word') || fileType.includes('document')) return '📝';
  if (fileType.includes('text')) return '📃';
  if (fileType.includes('image')) return '🖼️';
  return '📎';
}

// 格式化文件大小
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 生产环境文件解析方案建议
export const PRODUCTION_PARSING_SOLUTIONS = {
  // 方案1：阿里云文档智能
  aliyun: {
    name: '阿里云文档智能（DocMind）',
    url: 'https://www.aliyun.com/product/ai/docmind',
    features: ['PDF解析', 'Word解析', 'OCR识别', '表格识别'],
    cost: '¥0.1-0.5/页',
    recommendation: '推荐，国内访问快，准确率高',
  },
  
  // 方案2：腾讯云智能结构化
  tencent: {
    name: '腾讯云智能结构化识别',
    url: 'https://cloud.tencent.com/product/ocr',
    features: ['OCR', '表格识别', '卡证识别'],
    cost: '¥0.05-0.2/次',
    recommendation: '性价比高',
  },
  
  // 方案3：开源方案
  opensource: {
    name: '开源方案（PDF.js + Tesseract）',
    url: 'https://github.com/mozilla/pdf.js',
    features: ['PDF解析', 'OCR'],
    cost: '免费（需自建服务器）',
    recommendation: '适合技术能力强的团队',
  },
};
