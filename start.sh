#!/bin/bash

echo "🚀 智答AI 启动脚本"
echo "=================="

# 检查node_modules是否存在
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
fi

# 检查环境变量
if [ ! -f ".env.local" ]; then
    echo "⚠️  警告：未找到 .env.local 文件"
    echo "请复制 .env.example 为 .env.local 并配置API密钥"
    echo ""
    echo "当前将使用模拟数据运行（演示模式）"
    echo ""
fi

echo "🌐 启动开发服务器..."
echo ""
echo "访问地址：http://localhost:3000"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

npm run dev
