import { ComparisonResult } from '@/types';

export function generateWordContent(data: ComparisonResult): string {
  const { question, expert, responses, analysis } = data;
  
  return `
智答AI - 多模型对比报告
================

问题：${question}
评审专家：${expert.role}（${expert.standard}，${expert.focus}）
生成时间：${new Date(data.createdAt).toLocaleString('zh-CN')}

================
评审结论
================

🏆 最佳答案：${analysis.bestChoice}
💡 选择理由：${analysis.reason}

================
各模型表现
================

${analysis.comments.map(c => `
【${c.model}】
标签：${c.tag}
评价：${c.comment}
`).join('\n')}

================
详细回答对比
================

${responses.map(r => `
【${r.modelName}】
${r.content}
`).join('\n================\n')}

================
报告生成：智答AI (zhida.ai)
  `;
}

export function generateMarkdownContent(data: ComparisonResult): string {
  const { question, expert, responses, analysis } = data;
  
  return `# 智答AI - 多模型对比报告

## 问题
${question}

## 评审配置
- **评审专家**：${expert.role}
- **评审标准**：${expert.standard}
- **关注重点**：${expert.focus}

## 评审结论

### 🏆 最佳答案
**${analysis.bestChoice}**

### 💡 选择理由
${analysis.reason}

## 各模型表现

${analysis.comments.map(c => `### ${c.model}
- **标签**：${c.tag}
- **评价**：${c.comment}
`).join('\n')}

## 详细回答对比

${responses.map(r => `### ${r.modelName}
\`\`\`
${r.content}
\`\`\`
`).join('\n---\n')}

---
*报告生成：智答AI*
`;
}

export function downloadTextFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadMarkdownFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
