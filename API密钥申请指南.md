# API密钥申请指南

## 概述

智答AI需要调用以下三个AI平台的API：
1. **OpenAI** - GPT-4o
2. **Anthropic** - Claude 3.5 Sonnet
3. **Moonshot** - Kimi

**至少配置一个即可运行**，建议三个都配置以获得最佳体验。

---

## 1. OpenAI API Key（GPT-4o）

### 申请步骤

#### 步骤1：注册账号
1. 访问 https://platform.openai.com
2. 点击 "Sign up" 注册
3. 可以使用邮箱或Google/Microsoft账号
4. 完成手机号验证（需要海外手机号，可使用接码平台）

#### 步骤2：充值账户
1. 登录后点击右上角个人头像 → "Billing"
2. 点击 "Add to credit balance"
3. 输入充值金额（建议 $10-20 起步）
4. 绑定信用卡（需要海外信用卡）
   - 如果没有，可使用虚拟信用卡服务（如Depay、OneKey）
   - 或通过淘宝代充（有风险，谨慎选择）

#### 步骤3：创建API Key
1. 点击右上角个人头像 → "API keys"
2. 点击 "Create new secret key"
3. 输入名称（如 "ZhiDa AI"）
4. 点击 "Create secret key"
5. **立即复制保存**（只显示一次！）

#### 步骤4：配置到项目
将复制的密钥填入 `.env.local`：
```
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
```

### 费用说明
- GPT-4o：输入 $5/1M tokens，输出 $15/1M tokens
- 每次对比约消耗：输入500 tokens + 输出1000 tokens
- 单次成本约：¥0.15

---

## 2. Anthropic API Key（Claude 3.5）

### 申请步骤

#### 步骤1：注册账号
1. 访问 https://console.anthropic.com
2. 点击 "Get Started" 或 "Sign up"
3. 使用邮箱注册
4. 完成邮箱验证

#### 步骤2：申请API访问
1. 登录后点击 "Get API keys"
2. 填写申请表格：
   - 使用目的："Building an AI comparison tool for legal professionals"
   - 预期使用量："Approximately 1000 requests per month"
   - 公司/组织：可填个人姓名
3. 提交申请，等待审核（通常1-3个工作日）
4. 审核通过后会收到邮件通知

#### 步骤3：创建API Key
1. 审核通过后，进入 "API keys" 页面
2. 点击 "Create Key"
3. 输入名称（如 "ZhiDa AI Production"）
4. 点击 "Create"
5. **立即复制保存**

#### 步骤4：充值账户
1. 进入 "Billing" 页面
2. 绑定信用卡（同样需要海外信用卡）
3. 充值建议：$10-20起步

#### 步骤5：配置到项目
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxx
```

### 费用说明
- Claude 3.5 Sonnet：输入 $3/1M tokens，输出 $15/1M tokens
- 单次成本约：¥0.12

---

## 3. Moonshot API Key（Kimi）

### 申请步骤（推荐，国内友好）

#### 步骤1：注册账号
1. 访问 https://platform.moonshot.cn
2. 点击 "注册"
3. 使用手机号注册（国内手机号即可）
4. 完成实名认证（需要身份证）

#### 步骤2：创建API Key
1. 登录后进入 "API Key 管理"
2. 点击 "新建"
3. 输入名称（如 "智答AI"）
4. 点击 "确定"
5. **立即复制保存**

#### 步骤3：充值账户
1. 进入 "充值" 页面
2. 选择充值金额（建议 ¥50-100 起步）
3. 支持支付宝付款！

#### 步骤4：配置到项目
```
MOONSHOT_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
```

### 费用说明
- Kimi：输入 ¥0.012/1K tokens，输出 ¥0.024/1K tokens
- 单次成本约：¥0.08
- **优势**：支持支付宝，国内访问稳定

---

## 快速配置清单

### 最低配置（可运行）
至少配置一个API密钥：
```
# 推荐优先配置（国内友好）
MOONSHOT_API_KEY=sk-your-moonshot-key

# 或配置OpenAI
OPENAI_API_KEY=sk-your-openai-key

# 或配置Anthropic
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
```

### 推荐配置（最佳体验）
配置全部三个API密钥：
```
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
MOONSHOT_API_KEY=sk-your-moonshot-key
```

---

## 成本估算

### 单次对比成本

| 模型 | 单次成本 | 备注 |
|------|----------|------|
| GPT-4o | ~¥0.15 | |
| Claude 3.5 | ~¥0.12 | |
| Kimi | ~¥0.08 | 最经济 |
| **总计** | **~¥0.35** | 三模型同时调用 |

### 月度成本预估

| 使用量 | 月度成本 | 适用场景 |
|--------|----------|----------|
| 100次/月 | ¥35 | 个人轻度使用 |
| 500次/月 | ¥175 | 个人日常使用 |
| 1000次/月 | ¥350 | 个人重度使用 |
| 5000次/月 | ¥1,750 | 小团队使用 |
| 10000次/月 | ¥3,500 | 中型团队 |

### 省钱技巧

1. **优先使用Kimi** - 成本最低，国内访问快
2. **设置使用限制** - 免费版限制每日3次
3. **缓存常见问题** - 相同问题直接返回缓存结果
4. **优化Prompt** - 减少不必要的token消耗

---

## 常见问题

### Q1: 没有海外信用卡怎么办？

**方案A：使用Kimi（推荐）**
- 国内公司，支持支付宝
- 无需海外信用卡

**方案B：虚拟信用卡**
- Depay、OneKey等服务
- 用USDT充值，然后绑定到OpenAI/Anthropic

**方案C：淘宝代充（有风险）**
- 搜索 "OpenAI API代充"
- 注意选择信誉好的商家
- 存在账号被封风险

### Q2: API Key泄露了怎么办？

1. 立即登录对应平台
2. 删除泄露的API Key
3. 创建新的API Key
4. 更新项目中的配置
5. 检查账户消费记录，确认无异常

### Q3: 如何监控API使用情况？

**OpenAI**
- 登录 https://platform.openai.com/usage
- 查看实时使用量和费用

**Anthropic**
- 登录 https://console.anthropic.com/settings/usage
- 查看使用统计

**Moonshot**
- 登录 https://platform.moonshot.cn/console/statistics
- 查看调用次数和费用

### Q4: API调用失败怎么办？

**检查清单：**
1. API Key是否正确复制（不要有多余空格）
2. 账户是否有余额
3. 是否超出速率限制
4. 网络连接是否正常

**常见错误：**
- `401 Unauthorized` - API Key无效或过期
- `429 Rate Limit` - 请求太频繁，请稍后再试
- `Insufficient Quota` - 账户余额不足

---

## 配置验证

配置完成后，运行以下命令测试：

```bash
cd /Users/ai-computer/Nutstore\ Files/.symlinks/坚果云/2026/zhida-ai
npm run dev
```

访问 http://localhost:3000，输入问题测试。

如果看到真实的AI回答（而非"【XXX回答示例】"），说明配置成功！

---

## 安全建议

1. **不要将API Key提交到Git仓库**
   - 已配置 `.gitignore` 忽略 `.env.local`
   - 如误提交，立即删除并重新生成

2. **定期轮换API Key**
   - 建议每3个月更换一次
   - 旧Key删除，新Key更新

3. **设置使用限额**
   - OpenAI：可设置月度使用上限
   - Anthropic：可设置预算警报
   - Moonshot：可设置余额提醒

4. **监控异常使用**
   - 定期查看使用统计
   - 发现异常立即停用API Key

---

## 获取帮助

遇到问题？
- OpenAI: https://help.openai.com
- Anthropic: https://support.anthropic.com
- Moonshot: https://platform.moonshot.cn/docs
