#!/bin/bash

echo "🚀 智答AI 部署脚本"
echo "=================="
echo ""

# 检查git配置
if [ -z "$(git config --global user.name)" ]; then
    echo "⚙️  配置Git用户名..."
    git config --global user.name "ZhiDa AI"
fi

if [ -z "$(git config --global user.email)" ]; then
    echo "⚙️  配置Git邮箱..."
    git config --global user.email "deploy@zhida-ai.com"
fi

# 检查是否有远程仓库
REMOTE_EXISTS=$(git remote -v)

if [ -z "$REMOTE_EXISTS" ]; then
    echo ""
    echo "📦 请先创建GitHub仓库并推送代码："
    echo ""
    echo "1. 访问 https://github.com/new 创建新仓库"
    echo "   仓库名建议：zhida-ai"
    echo "   选择 Public（公开）"
    echo ""
    echo "2. 创建后，运行以下命令："
    echo "   git remote add origin https://github.com/你的用户名/zhida-ai.git"
    echo "   git push -u origin main"
    echo ""
    echo "3. 然后访问 https://vercel.com 部署"
    echo ""
    exit 1
fi

echo "✅ Git配置完成"
echo ""

# 检查环境变量
echo "🔍 检查环境变量..."
if grep -q "your_" .env.local; then
    echo "⚠️  警告：环境变量中包含默认值，请确保已配置真实的API密钥"
fi

# 构建项目
echo "🏗️  构建项目..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ 构建失败"
    exit 1
fi

echo "✅ 构建成功"
echo ""

# 提交代码
echo "📤 提交代码到Git..."
git add .
git commit -m "Deploy: $(date '+%Y-%m-%d %H:%M:%S')"
git push origin main

if [ $? -ne 0 ]; then
    echo "❌ 推送失败"
    exit 1
fi

echo "✅ 代码已推送到GitHub"
echo ""

echo "🎉 部署准备完成！"
echo ""
echo "下一步："
echo "1. 访问 https://vercel.com"
echo "2. 使用GitHub账号登录"
echo "3. 导入 zhida-ai 仓库"
echo "4. 配置环境变量（ZHIPU_API_KEY）"
echo "5. 点击 Deploy"
echo ""
