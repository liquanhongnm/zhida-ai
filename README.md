# 智答AI (ZhiDa AI)

为律师、知识工作者打造的专业AI问答对比工具

🌐 **在线体验**: https://zhida-ai.vercel.app (示例)

---

## 产品亮点

✨ **智能模型推荐** - 根据问题类型自动匹配最优3个AI模型  
👨‍⚖️ **专家评审系统** - 可定义专业身份，获得针对性点评  
📊 **三模对比展示** - GPT-4o、Claude 3.5、Kimi并排对比  
📄 **一键生成报告** - Word/Markdown格式直接导出  

---

## 三步使用流程

```
Step 1: 定义评审专家
    ↓ 选择身份（律师/研究员/咨询师）
    ↓ 设置标准（严格/平衡/实用）
    ↓ 确定重点（准确性/完整性/清晰度）
    
Step 2: 输入问题
    ↓ 输入问题描述
    ↓ 可选：上传文件（PDF/Word/图片）
    ↓ 系统自动推荐3个AI模型
    
Step 3: 查看对比结果
    ↓ 三模型答案并排展示
    ↓ 专家评审结论
    ↓ 一键导出报告
```

---

## 快速开始

### 1. 本地运行（5分钟）

```bash
# 克隆项目
git clone https://github.com/yourusername/zhida-ai.git
cd zhida-ai

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

### 2. 配置API密钥（可选）

复制 `.env.example` 为 `.env.local`，填入API密钥：

```bash
# 至少配置一个即可运行
MOONSHOT_API_KEY=sk-your-moonshot-key  # 推荐，国内友好
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
```

**获取API密钥：** 查看 `API密钥申请指南.md`

### 3. 部署上线

**方案A：Vercel（推荐，免费）**
```bash
# 推送到GitHub
git push origin main

# 在Vercel导入项目，自动部署
```

**方案B：静态导出**
```bash
npm run build
# dist/ 目录可部署到任何静态托管
```

详细部署步骤见 `部署指南.md`

---

## 技术栈

- **前端**: Next.js 15 + React 19 + TypeScript + Tailwind CSS + shadcn/ui
- **后端**: Next.js API Routes
- **AI模型**: GPT-4o、Claude 3.5、Kimi
- **部署**: Vercel / 静态导出

---

## 项目文档

| 文档 | 内容 | 阅读时间 |
|------|------|----------|
| [产品说明.md](./产品说明.md) | 产品规划、市场分析、商业模式 | 20分钟 |
| [API密钥申请指南.md](./API密钥申请指南.md) | 如何申请OpenAI/Claude/Kimi API | 15分钟 |
| [部署准备清单.md](./部署准备清单.md) | 部署前准备事项 | 10分钟 |
| [部署指南.md](./部署指南.md) | 详细部署步骤（Vercel/阿里云/自建） | 20分钟 |
| [推广策略.md](./推广策略.md) | 市场推广计划（Product Hunt/小红书/知乎） | 30分钟 |
| [执行手册.md](./执行手册.md) | 完整执行路线图和检查清单 | 10分钟 |

---

## 定价策略

| 版本 | 价格 | 功能 |
|------|------|------|
| 🆓 免费版 | ¥0 | 每日3次对比，基础模型 |
| ⭐ 专业版 | ¥29/月 | 无限次，全模型，文档导出，历史记录 |
| 🏢 团队版 | ¥99/人/月 | 多人协作，团队知识库，管理员后台 |

---

## 差异化优势

### vs Poe
- ✅ 智能模型推荐（vs 手动选择）
- ✅ 专家评审结论（vs 简单并排）
- ✅ 一键导出报告（vs 无法保存）

### vs LM Arena
- ✅ 无需注册即可使用
- ✅ 专业评审系统
- ✅ 结果导向，直接推荐最佳答案

---

## 截图展示

### Step 1: 定义评审专家
选择您的专业身份和评审标准

### Step 2: 输入问题
系统自动推荐最适合的3个AI模型

### Step 3: 查看对比结果
专家评审结论 + 三模型并排对比 + 一键导出

---

## 开发路线图

### ✅ 已完成（MVP）
- [x] 三步使用流程
- [x] 智能模型推荐
- [x] 专家评审系统
- [x] 三模型对比展示
- [x] 文档导出功能
- [x] 响应式设计

### 🚧 进行中
- [ ] 用户系统和历史记录
- [ ] 付费功能集成
- [ ] 更多AI模型（DeepSeek、文心一言）

### 📅 计划中
- [ ] 文件内容解析
- [ ] 团队协作功能
- [ ] API开放
- [ ] 模板市场

---

## 贡献指南

欢迎提交Issue和PR！

### 提交Issue
- 描述清楚问题和复现步骤
- 提供截图和错误信息
- 标注环境信息（浏览器、操作系统）

### 提交PR
1. Fork项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开Pull Request

---

## 支持我们

如果这个项目对你有帮助，请给我们一个 ⭐ Star！

也欢迎分享给需要的朋友：
- 律师朋友
- 咨询顾问
- 知识工作者
- AI爱好者

---

## 联系我们

- 📧 邮箱: support@zhida-ai.com
- 💬 微信: [二维码]
- 🐦 Twitter: @ZhiDaAI
- 🌐 网站: https://zhida-ai.com

---

## 许可证

MIT License

Copyright (c) 2025 智答AI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

**用AI的力量，让专业工作更高效！** 🚀
