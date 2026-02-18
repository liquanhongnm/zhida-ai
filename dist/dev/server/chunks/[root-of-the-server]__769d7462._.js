module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/types/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FOCUSES",
    ()=>FOCUSES,
    "MODELS",
    ()=>MODELS,
    "ROLES",
    ()=>ROLES,
    "STANDARDS",
    ()=>STANDARDS,
    "SUPPORTED_FILE_TYPES",
    ()=>SUPPORTED_FILE_TYPES,
    "USAGE_SCENARIOS",
    ()=>USAGE_SCENARIOS
]);
const ROLES = [
    {
        value: 'lawyer',
        label: '执业律师',
        description: '注重法律准确性、条款严谨性、实务可操作性'
    },
    {
        value: 'paralegal',
        label: '律师助理',
        description: '注重信息完整、格式规范、便于整理'
    },
    {
        value: 'legal_counsel',
        label: '企业法务',
        description: '注重合规性、风险控制、商业可行性'
    },
    {
        value: 'consultant',
        label: '咨询顾问',
        description: '注重逻辑严密、分析全面、建议可行'
    },
    {
        value: 'researcher',
        label: '学术研究员',
        description: '注重理论深度、引用规范、论证严谨'
    },
    {
        value: 'custom',
        label: '自定义身份',
        description: '根据您的特定需求定制评审标准'
    }
];
const STANDARDS = [
    {
        value: 'strict',
        label: '严格标准',
        description: '高标准、严要求，追求专业极致'
    },
    {
        value: 'balanced',
        label: '平衡标准',
        description: '兼顾专业性与实用性'
    },
    {
        value: 'practical',
        label: '实用标准',
        description: '注重实际可用，快速解决问题'
    }
];
const FOCUSES = [
    {
        value: 'accuracy',
        label: '准确性优先',
        description: '法律条文准确、无错误'
    },
    {
        value: 'completeness',
        label: '完整性优先',
        description: '全面详尽、不遗漏要点'
    },
    {
        value: 'risk',
        label: '风险识别优先',
        description: '重点关注潜在风险点'
    },
    {
        value: 'efficiency',
        label: '效率优先',
        description: '简洁直接、快速获取核心'
    }
];
const MODELS = {
    // 免费/高性价比模型（优先推荐）
    'doubao-lite': {
        name: '豆包Lite',
        provider: '字节跳动',
        color: 'bg-blue-500',
        costPer1K: 0.0003,
        maxTokens: 4096,
        features: [
            '速度快',
            '成本低',
            '日常法律问答'
        ],
        recommended: true
    },
    'glm-4-flash': {
        name: 'GLM-4-Flash',
        provider: '智谱AI',
        color: 'bg-purple-500',
        costPer1K: 0.0005,
        maxTokens: 8192,
        features: [
            '免费额度高',
            '中文理解好',
            '法律场景优化'
        ],
        recommended: true
    },
    'qwen-turbo': {
        name: '通义千问-Turbo',
        provider: '阿里云',
        color: 'bg-orange-500',
        costPer1K: 0.002,
        maxTokens: 8192,
        features: [
            '性价比高',
            '长文本支持',
            '文档理解'
        ],
        recommended: true
    },
    // 付费模型（高质量）
    'doubao-pro': {
        name: '豆包Pro',
        provider: '字节跳动',
        color: 'bg-blue-600',
        costPer1K: 0.005,
        maxTokens: 8192,
        features: [
            '质量高',
            '逻辑严密',
            '复杂分析'
        ],
        recommended: false
    },
    'glm-4': {
        name: 'GLM-4',
        provider: '智谱AI',
        color: 'bg-purple-600',
        costPer1K: 0.01,
        maxTokens: 8192,
        features: [
            '高质量',
            '专业性强',
            '法律场景'
        ],
        recommended: false
    },
    'qwen-max': {
        name: '通义千问-Max',
        provider: '阿里云',
        color: 'bg-orange-600',
        costPer1K: 0.02,
        maxTokens: 8192,
        features: [
            '顶级质量',
            '长文本',
            '深度分析'
        ],
        recommended: false
    },
    // 长文本模型（文件处理专用）
    'kimi-latest': {
        name: 'Kimi',
        provider: 'Moonshot',
        color: 'bg-green-500',
        costPer1K: 0.012,
        maxTokens: 200000,
        features: [
            '超长文本',
            '文件理解',
            '中文优化'
        ],
        recommended: false
    }
};
const SUPPORTED_FILE_TYPES = [
    {
        type: 'application/pdf',
        ext: '.pdf',
        name: 'PDF文档',
        maxSize: 20 * 1024 * 1024
    },
    {
        type: 'application/msword',
        ext: '.doc',
        name: 'Word文档',
        maxSize: 10 * 1024 * 1024
    },
    {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ext: '.docx',
        name: 'Word文档',
        maxSize: 10 * 1024 * 1024
    },
    {
        type: 'text/plain',
        ext: '.txt',
        name: '文本文件',
        maxSize: 5 * 1024 * 1024
    },
    {
        type: 'image/jpeg',
        ext: '.jpg',
        name: 'JPEG图片',
        maxSize: 10 * 1024 * 1024
    },
    {
        type: 'image/png',
        ext: '.png',
        name: 'PNG图片',
        maxSize: 10 * 1024 * 1024
    }
];
const USAGE_SCENARIOS = {
    'contract_review': {
        name: '合同审查',
        description: '审查合同条款，识别风险点',
        recommendedModels: [
            'glm-4-flash',
            'doubao-lite',
            'qwen-turbo'
        ],
        promptTemplate: '请作为专业律师，审查以下合同内容，重点关注：1）风险条款 2）不利条款 3）缺失条款 4）修改建议'
    },
    'legal_research': {
        name: '法律研究',
        description: '法律问题研究、案例分析',
        recommendedModels: [
            'glm-4',
            'qwen-max',
            'doubao-pro'
        ],
        promptTemplate: '请对以下法律问题进行深入研究，提供：1）相关法条 2）典型案例 3）学理分析 4）实务建议'
    },
    'document_analysis': {
        name: '文档分析',
        description: '分析法律文件、证据材料',
        recommendedModels: [
            'kimi-latest',
            'qwen-turbo',
            'glm-4-flash'
        ],
        promptTemplate: '请分析以下文档内容，提取关键信息：1）核心事实 2）争议焦点 3）证据链 4）法律适用'
    },
    'legal_writing': {
        name: '文书起草',
        description: '起草法律文书、律师函',
        recommendedModels: [
            'doubao-pro',
            'glm-4',
            'qwen-max'
        ],
        promptTemplate: '请根据以下要求起草法律文书，要求：1）格式规范 2）逻辑严密 3）用语准确 4）符合实务'
    },
    'general': {
        name: '一般咨询',
        description: '日常法律咨询、问题解答',
        recommendedModels: [
            'doubao-lite',
            'glm-4-flash',
            'qwen-turbo'
        ],
        promptTemplate: '请回答以下法律问题，要求：1）准确可靠 2）通俗易懂 3）实用可行'
    }
};
}),
"[project]/src/lib/model-selector.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "detectScenario",
    ()=>detectScenario,
    "estimateCost",
    ()=>estimateCost,
    "getModelColor",
    ()=>getModelColor,
    "getModelCost",
    ()=>getModelCost,
    "getModelDisplayName",
    ()=>getModelDisplayName,
    "getRecommendationReason",
    ()=>getRecommendationReason,
    "getScenarioPrompt",
    ()=>getScenarioPrompt,
    "recommendModels",
    ()=>recommendModels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/types/index.ts [app-route] (ecmascript)");
;
function recommendModels(question, hasFile, fileType, fileSize, userTier = 'free') {
    const lowerQ = question.toLowerCase();
    // 1. 根据文件类型和大小推荐
    if (hasFile && fileType) {
        // PDF文件 - 可能是合同、法律文书
        if (fileType.includes('pdf')) {
            // 大文件（>5MB）- 需要长文本模型
            if (fileSize && fileSize > 5 * 1024 * 1024) {
                return userTier === 'pro' ? [
                    'kimi-latest',
                    'qwen-turbo',
                    'glm-4-flash'
                ] // Pro用户可用Kimi
                 : [
                    'qwen-turbo',
                    'glm-4-flash',
                    'doubao-lite'
                ]; // 免费用户使用高性价比模型
            }
            // 普通PDF - 合同审查场景
            return [
                'glm-4-flash',
                'qwen-turbo',
                'doubao-lite'
            ];
        }
        // Word文档 - 合同、文书
        if (fileType.includes('word') || fileType.includes('document')) {
            return [
                'glm-4-flash',
                'doubao-lite',
                'qwen-turbo'
            ];
        }
        // 图片 - 可能是扫描件、证据
        if (fileType.includes('image')) {
            return [
                'qwen-turbo',
                'glm-4-flash',
                'doubao-lite'
            ];
        }
    }
    // 2. 根据问题类型推荐
    // 合同审查相关
    if (lowerQ.includes('合同') || lowerQ.includes('审查') || lowerQ.includes('条款') || lowerQ.includes('违约') || lowerQ.includes('风险')) {
        return [
            'glm-4-flash',
            'qwen-turbo',
            'doubao-lite'
        ];
    }
    // 法律研究相关
    if (lowerQ.includes('法条') || lowerQ.includes('案例') || lowerQ.includes('判例') || lowerQ.includes('司法解释') || lowerQ.includes('学理')) {
        return userTier === 'pro' ? [
            'glm-4',
            'qwen-max',
            'doubao-pro'
        ] : [
            'glm-4-flash',
            'qwen-turbo',
            'doubao-lite'
        ];
    }
    // 文书起草相关
    if (lowerQ.includes('起草') || lowerQ.includes('撰写') || lowerQ.includes('律师函') || lowerQ.includes('起诉状') || lowerQ.includes('答辩状')) {
        return userTier === 'pro' ? [
            'doubao-pro',
            'glm-4',
            'qwen-max'
        ] : [
            'doubao-lite',
            'glm-4-flash',
            'qwen-turbo'
        ];
    }
    // 证据/文档分析
    if (lowerQ.includes('证据') || lowerQ.includes('分析') || lowerQ.includes('材料') || lowerQ.includes('事实')) {
        return [
            'qwen-turbo',
            'glm-4-flash',
            'doubao-lite'
        ];
    }
    // 劳动纠纷
    if (lowerQ.includes('劳动') || lowerQ.includes('仲裁') || lowerQ.includes('工伤') || lowerQ.includes('辞退') || lowerQ.includes('赔偿')) {
        return [
            'glm-4-flash',
            'doubao-lite',
            'qwen-turbo'
        ];
    }
    // 婚姻家事
    if (lowerQ.includes('离婚') || lowerQ.includes('财产分割') || lowerQ.includes('抚养权') || lowerQ.includes('继承')) {
        return [
            'glm-4-flash',
            'qwen-turbo',
            'doubao-lite'
        ];
    }
    // 公司/商事
    if (lowerQ.includes('公司') || lowerQ.includes('股权') || lowerQ.includes('股东') || lowerQ.includes('并购') || lowerQ.includes('投资')) {
        return userTier === 'pro' ? [
            'glm-4',
            'doubao-pro',
            'qwen-max'
        ] : [
            'glm-4-flash',
            'doubao-lite',
            'qwen-turbo'
        ];
    }
    // 3. 默认推荐（高性价比组合）
    return [
        'glm-4-flash',
        'doubao-lite',
        'qwen-turbo'
    ];
}
function getModelDisplayName(modelId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MODELS"][modelId]?.name || modelId;
}
function getModelColor(modelId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MODELS"][modelId]?.color || 'bg-gray-500';
}
function getModelCost(modelId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MODELS"][modelId]?.costPer1K || 0.01;
}
function estimateCost(modelIds, inputTokens = 1000, outputTokens = 2000) {
    let totalCost = 0;
    for (const modelId of modelIds){
        const costPer1K = getModelCost(modelId);
        // 假设输入和输出各占一半
        totalCost += inputTokens / 1000 * costPer1K + outputTokens / 1000 * costPer1K * 2;
    }
    return totalCost;
}
function getRecommendationReason(modelId, question, hasFile, fileType) {
    const model = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MODELS"][modelId];
    if (!model) return '';
    const reasons = [];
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
function detectScenario(question, hasFile) {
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
function getScenarioPrompt(scenarioKey, userContent, fileContent) {
    const scenario = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["USAGE_SCENARIOS"][scenarioKey];
    if (!scenario) return userContent;
    const content = fileContent ? `${userContent}\n\n文档内容：\n${fileContent.substring(0, 10000)}` // 限制文件内容长度
     : userContent;
    return `${scenario.promptTemplate}\n\n${content}`;
}
}),
"[project]/src/lib/ai-clients.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyzeResponses",
    ()=>analyzeResponses,
    "callModel",
    ()=>callModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/model-selector.ts [app-route] (ecmascript)");
;
// ==========================================
// 国内AI模型API配置
// ==========================================
// 智谱AI (GLM)
const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY || '';
const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';
// 阿里云 (通义千问)
const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY || '';
const DASHSCOPE_API_URL = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';
// 字节跳动 (豆包)
const DOUBAO_API_KEY = process.env.DOUBAO_API_KEY || '';
const DOUBAO_API_URL = 'https://ark.cn-beijing.volces.com/api/v3/chat/completions';
// Moonshot (Kimi)
const MOONSHOT_API_KEY = process.env.MOONSHOT_API_KEY || '';
const MOONSHOT_API_URL = 'https://api.moonshot.cn/v1/chat/completions';
// 是否使用模拟数据
const USE_MOCK = process.env.USE_MOCK === 'true' || !ZHIPU_API_KEY && !DASHSCOPE_API_KEY && !DOUBAO_API_KEY && !MOONSHOT_API_KEY;
async function callModel(model, question, expert, fileContent) {
    const startTime = Date.now();
    try {
        // 使用模拟数据
        if (USE_MOCK) {
            console.log(`[MOCK] 使用模拟数据: ${model}`);
            await simulateDelay(1000, 2500); // 模拟1-2.5秒延迟
            const content = await getMockResponse(model, question, expert, fileContent);
            return {
                model,
                modelName: getModelName(model),
                provider: getProvider(model),
                content,
                latency: Date.now() - startTime,
                cost: getModelCost(model)
            };
        }
        // 真实API调用
        let content = '';
        let cost = 0;
        switch(model){
            case 'glm-4-flash':
            case 'glm-4':
                ({ content, cost } = await callZhipu(model, question, expert, fileContent));
                break;
            case 'qwen-turbo':
            case 'qwen-max':
                ({ content, cost } = await callQwen(model, question, expert, fileContent));
                break;
            case 'doubao-lite':
            case 'doubao-pro':
                ({ content, cost } = await callDoubao(model, question, expert, fileContent));
                break;
            case 'kimi-latest':
                ({ content, cost } = await callKimi(model, question, expert, fileContent));
                break;
            default:
                ({ content, cost } = await callZhipu('glm-4-flash', question, expert, fileContent));
        }
        return {
            model,
            modelName: getModelName(model),
            provider: getProvider(model),
            content,
            latency: Date.now() - startTime,
            cost
        };
    } catch (error) {
        console.error(`调用 ${model} 失败:`, error);
        return {
            model,
            modelName: getModelName(model),
            provider: getProvider(model),
            content: `【调用失败】${getModelName(model)} 暂时无法响应。\n\n错误信息：${error instanceof Error ? error.message : '未知错误'}\n\n建议：\n1. 检查API密钥配置\n2. 稍后重试\n3. 使用其他模型`,
            latency: Date.now() - startTime,
            cost: 0
        };
    }
}
// ==========================================
// 各平台API调用实现
// ==========================================
// 智谱AI (GLM)
async function callZhipu(model, question, expert, fileContent) {
    if (!ZHIPU_API_KEY) throw new Error('智谱API密钥未配置');
    const scenario = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["detectScenario"])(question, !!fileContent);
    const prompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getScenarioPrompt"])(scenario, question, fileContent);
    const systemPrompt = expert ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。` : '你是一位专业律师，请提供准确、实用的法律建议。';
    const response = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${ZHIPU_API_KEY}`
        },
        body: JSON.stringify({
            model: model === 'glm-4-flash' ? 'glm-4-flash' : 'glm-4',
            messages: [
                {
                    role: 'system',
                    content: systemPrompt
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 4096
        })
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`智谱API错误: ${error}`);
    }
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '无响应';
    // 估算成本
    const inputTokens = Math.ceil(prompt.length / 4);
    const outputTokens = Math.ceil(content.length / 4);
    const costPer1K = model === 'glm-4-flash' ? 0.0005 : 0.01;
    const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
    return {
        content,
        cost
    };
}
// 阿里云 (通义千问)
async function callQwen(model, question, expert, fileContent) {
    if (!DASHSCOPE_API_KEY) throw new Error('阿里云API密钥未配置');
    const scenario = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["detectScenario"])(question, !!fileContent);
    const prompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getScenarioPrompt"])(scenario, question, fileContent);
    const systemPrompt = expert ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。` : '你是一位专业律师，请提供准确、实用的法律建议。';
    const response = await fetch(DASHSCOPE_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${DASHSCOPE_API_KEY}`
        },
        body: JSON.stringify({
            model: model === 'qwen-turbo' ? 'qwen-turbo' : 'qwen-max',
            input: {
                messages: [
                    {
                        role: 'system',
                        content: systemPrompt
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            },
            parameters: {
                temperature: 0.7,
                max_tokens: 4096
            }
        })
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`阿里云API错误: ${error}`);
    }
    const data = await response.json();
    const content = data.output?.text || '无响应';
    // 估算成本
    const inputTokens = Math.ceil(prompt.length / 4);
    const outputTokens = Math.ceil(content.length / 4);
    const costPer1K = model === 'qwen-turbo' ? 0.002 : 0.02;
    const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
    return {
        content,
        cost
    };
}
// 字节跳动 (豆包)
async function callDoubao(model, question, expert, fileContent) {
    if (!DOUBAO_API_KEY) throw new Error('豆包API密钥未配置');
    const scenario = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["detectScenario"])(question, !!fileContent);
    const prompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getScenarioPrompt"])(scenario, question, fileContent);
    const systemPrompt = expert ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。` : '你是一位专业律师，请提供准确、实用的法律建议。';
    const response = await fetch(DOUBAO_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${DOUBAO_API_KEY}`
        },
        body: JSON.stringify({
            model: model === 'doubao-lite' ? 'doubao-lite-4k' : 'doubao-pro-4k',
            messages: [
                {
                    role: 'system',
                    content: systemPrompt
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 4096
        })
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`豆包API错误: ${error}`);
    }
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '无响应';
    // 估算成本
    const inputTokens = Math.ceil(prompt.length / 4);
    const outputTokens = Math.ceil(content.length / 4);
    const costPer1K = model === 'doubao-lite' ? 0.0003 : 0.005;
    const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
    return {
        content,
        cost
    };
}
// Moonshot (Kimi)
async function callKimi(model, question, expert, fileContent) {
    if (!MOONSHOT_API_KEY) throw new Error('Moonshot API密钥未配置');
    const scenario = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["detectScenario"])(question, !!fileContent);
    const prompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getScenarioPrompt"])(scenario, question, fileContent);
    const systemPrompt = expert ? `你是一位${expert.role}，请以${expert.standard}，重点关注${expert.focus}来回答。` : '你是一位专业律师，请提供准确、实用的法律建议。';
    const response = await fetch(MOONSHOT_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${MOONSHOT_API_KEY}`
        },
        body: JSON.stringify({
            model: 'moonshot-v1-8k',
            messages: [
                {
                    role: 'system',
                    content: systemPrompt
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 4096
        })
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Kimi API错误: ${error}`);
    }
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '无响应';
    // 估算成本
    const inputTokens = Math.ceil(prompt.length / 4);
    const outputTokens = Math.ceil(content.length / 4);
    const costPer1K = 0.012;
    const cost = (inputTokens + outputTokens) / 1000 * costPer1K;
    return {
        content,
        cost
    };
}
async function analyzeResponses(question, responses, expertRole, standard, focus) {
    // 使用智谱AI进行分析（性价比高）
    if (ZHIPU_API_KEY && !USE_MOCK) {
        try {
            return await analyzeWithGLM(question, responses, expertRole, standard, focus);
        } catch (error) {
            console.error('GLM分析失败，使用默认分析:', error);
        }
    }
    // 默认分析逻辑
    return getDefaultAnalysis(responses, expertRole, standard, focus);
}
async function analyzeWithGLM(question, responses, expertRole, standard, focus) {
    const analysisPrompt = `
作为一位${expertRole}，请对以下${responses.length}个AI回答进行专业评审。

评审标准：${standard}
关注重点：${focus}

原始问题：${question}

${responses.map((r, i)=>`【${r.modelName}的回答】\n${r.content.substring(0, 2000)}\n`).join('\n')}

请从${expertRole}的专业视角，对以上答案进行评审：

1. 哪个答案最符合${focus}的要求？
2. 每个答案的优点和特色是什么？
3. 是否有遗漏的法律风险或重要信息？
4. 给出简短的专业评价

请以JSON格式输出：
{
  "bestChoice": "最佳答案的模型名称",
  "reason": "选择该答案的专业理由（50字以内）",
  "comments": [
    {"model": "模型名称", "tag": "评价标签（如：最严谨/最简洁/最全面）", "comment": "专业评价（50字以内）"}
  ],
  "riskAlert": "风险提示（如有，50字以内；如无，留空）"
}
`;
    const response = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${ZHIPU_API_KEY}`
        },
        body: JSON.stringify({
            model: 'glm-4-flash',
            messages: [
                {
                    role: 'system',
                    content: '你是一位专业的评审专家，请提供客观、专业的评价。'
                },
                {
                    role: 'user',
                    content: analysisPrompt
                }
            ],
            temperature: 0.7,
            max_tokens: 1000
        })
    });
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    // 解析JSON响应
    try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
    } catch (e) {
        console.error('解析GLM分析结果失败:', e);
    }
    return getDefaultAnalysis(responses, expertRole, standard, focus);
}
function getDefaultAnalysis(responses, expertRole, standard, focus) {
    const tags = [
        '最严谨',
        '最简洁',
        '最全面',
        '最实用',
        '最经济'
    ];
    const focusMap = {
        '准确性优先': '准确性',
        '完整性优先': '完整性',
        '风险识别优先': '风险识别',
        '效率优先': '效率'
    };
    const focusKey = focusMap[focus] || '综合表现';
    // 按成本排序，优先推荐性价比高的
    const sortedResponses = [
        ...responses
    ].sort((a, b)=>(a.cost || 0) - (b.cost || 0));
    const bestResponse = sortedResponses[0] || responses[0];
    return {
        bestChoice: bestResponse.modelName,
        reason: `作为${expertRole}，${bestResponse.modelName}在${focusKey}方面表现最佳，且成本较低（约¥${(bestResponse.cost || 0).toFixed(4)}），符合${standard}的评审要求。`,
        comments: responses.map((r, i)=>({
                model: r.modelName,
                tag: tags[i % tags.length],
                comment: `该答案在${focusKey}方面表现${i === 0 ? '突出' : '良好'}，成本约¥${(r.cost || 0).toFixed(4)}，${i === 0 ? '是最佳选择' : '可作为参考'}。`
            })),
        riskAlert: '以上AI回答仅供参考，建议结合专业判断和最新法律法规进行核实。'
    };
}
// ==========================================
// 辅助函数
// ==========================================
function getModelName(model) {
    const names = {
        'doubao-lite': '豆包Lite',
        'doubao-pro': '豆包Pro',
        'glm-4-flash': 'GLM-4-Flash',
        'glm-4': 'GLM-4',
        'qwen-turbo': '通义千问-Turbo',
        'qwen-max': '通义千问-Max',
        'kimi-latest': 'Kimi'
    };
    return names[model] || model;
}
function getProvider(model) {
    const providers = {
        'doubao-lite': '字节跳动',
        'doubao-pro': '字节跳动',
        'glm-4-flash': '智谱AI',
        'glm-4': '智谱AI',
        'qwen-turbo': '阿里云',
        'qwen-max': '阿里云',
        'kimi-latest': 'Moonshot'
    };
    return providers[model] || '未知';
}
function getModelCost(model) {
    const costs = {
        'doubao-lite': 0.0003,
        'doubao-pro': 0.005,
        'glm-4-flash': 0.0005,
        'glm-4': 0.01,
        'qwen-turbo': 0.002,
        'qwen-max': 0.02,
        'kimi-latest': 0.012
    };
    return costs[model] || 0.01;
}
function simulateDelay(min, max) {
    const delay = Math.random() * (max - min) + min;
    return new Promise((resolve)=>setTimeout(resolve, delay));
}
// ==========================================
// 模拟响应（用于测试）
// ==========================================
async function getMockResponse(model, question, expert, fileContent) {
    const hasFile = !!fileContent;
    switch(model){
        case 'doubao-lite':
            return getDoubaoLiteMock(question, hasFile, fileContent);
        case 'glm-4-flash':
            return getGLMFlashMock(question, hasFile, fileContent);
        case 'qwen-turbo':
            return getQwenTurboMock(question, hasFile, fileContent);
        default:
            return getGLMFlashMock(question, hasFile, fileContent);
    }
}
function getDoubaoLiteMock(question, hasFile, fileContent) {
    return `【豆包Lite回答】

针对您的问题，我提供以下简明分析：

**核心要点：**
1. 首先明确相关法律依据和适用条款
2. 分析关键事实和证据链
3. 识别潜在风险和注意事项

**实务建议：**
- 立即采取的措施
- 中期规划建议
- 长期防范策略

${hasFile ? '\n**文件分析：**\n根据您提供的文件材料，我注意到其中涉及的关键信息...' : ''}

【提示】豆包Lite为轻量级模型，响应快速、成本极低，适合日常法律咨询和简单文件审查。如需更深入的分析，建议使用GLM-4或通义千问。`;
}
function getGLMFlashMock(question, hasFile, fileContent) {
    return `【GLM-4-Flash回答】

我将从法律专业角度为您分析：

## 一、问题定性

首先需要明确本案的法律性质和适用的法律关系...

## 二、法律依据

### 2.1 相关法条
- 《民法典》第XXX条
- 《合同法》相关规定
- 司法解释

### 2.2 典型案例
参考类似案例的裁判思路...

## 三、风险分析

1. **法律风险**：...
2. **证据风险**：...
3. **程序风险**：...

## 四、实务建议

1. **证据收集**：建议收集...
2. **策略制定**：可考虑...
3. **时间节点**：注意...

${hasFile ? '\n## 五、文件内容分析\n\n结合您提供的文件，我注意到以下关键信息...' : ''}

【提示】GLM-4-Flash为智谱AI的高性价比模型，免费额度充足，适合常规法律分析和文件处理。`;
}
function getQwenTurboMock(question, hasFile, fileContent) {
    return `【通义千问-Turbo回答】

您好！针对您的法律咨询，我整理了以下详细分析：

**一、案情梳理**
根据您描述的情况，本案涉及的主要法律问题是...

**二、法律分析**

1. **第一层次：实体法分析**
   - 权利义务关系
   - 法律责任认定
   - 损害赔偿计算

2. **第二层次：程序法分析**
   - 诉讼时效
   - 管辖法院
   - 举证责任

3. **第三层次：实务操作**
   - 证据准备
   - 诉讼策略
   - 调解可能性

**三、风险提示**

⚠️ **高风险点**
- 风险一及应对措施
- 风险二及应对措施

💡 **建议行动**
- 短期（1周内）：...
- 中期（1月内）：...
- 长期（3月内）：...

${hasFile ? '\n**四、文件材料解读**\n\n关于您上传的文件，我的专业意见是...' : ''}

【提示】通义千问-Turbo为阿里云的中端模型，性价比较高，适合中等复杂度的法律分析和文件处理。`;
}
}),
"[project]/src/app/api/chat/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/model-selector.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ai$2d$clients$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ai-clients.ts [app-route] (ecmascript)");
;
;
;
async function POST(req) {
    try {
        const { question, expert, fileUrl, fileType, fileContent, fileSize } = await req.json();
        if (!question || !expert) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '缺少必要参数'
            }, {
                status: 400
            });
        }
        // 1. 智能推荐模型（默认免费版，使用高性价比模型）
        const models = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$model$2d$selector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["recommendModels"])(question, !!fileUrl, fileType, fileSize, 'free');
        // 2. 并行调用3个模型
        const responses = await Promise.all(models.map(async (model)=>{
            try {
                return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ai$2d$clients$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["callModel"])(model, question, expert, fileContent);
            } catch (error) {
                console.error(`Model ${model} failed:`, error);
                return {
                    model,
                    modelName: getModelName(model),
                    provider: getProvider(model),
                    content: `【调用失败】该模型暂时无法响应，请稍后重试。\n\n建议：\n1. 检查API密钥配置\n2. 使用其他模型\n3. 联系技术支持`,
                    latency: 0,
                    cost: 0
                };
            }
        }));
        // 3. 专家评审分析
        const analysis = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ai$2d$clients$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["analyzeResponses"])(question, responses, expert.role, expert.standard, expert.focus);
        // 4. 计算总成本
        const totalCost = responses.reduce((sum, r)=>sum + (r.cost || 0), 0);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
                    size: fileSize || 0
                } : undefined
            }
        });
    } catch (error) {
        console.error('Chat API error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: '处理请求时出错'
        }, {
            status: 500
        });
    }
}
function getModelName(model) {
    const names = {
        'doubao-lite': '豆包Lite',
        'doubao-pro': '豆包Pro',
        'glm-4-flash': 'GLM-4-Flash',
        'glm-4': 'GLM-4',
        'qwen-turbo': '通义千问-Turbo',
        'qwen-max': '通义千问-Max',
        'kimi-latest': 'Kimi'
    };
    return names[model] || model;
}
function getProvider(model) {
    const providers = {
        'doubao-lite': '字节跳动',
        'doubao-pro': '字节跳动',
        'glm-4-flash': '智谱AI',
        'glm-4': '智谱AI',
        'qwen-turbo': '阿里云',
        'qwen-max': '阿里云',
        'kimi-latest': 'Moonshot'
    };
    return providers[model] || '未知';
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__769d7462._.js.map