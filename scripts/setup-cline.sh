#!/bin/bash

echo "🚀 Setting up Cline integration..."

# 1. 添加 Cline 作为 git submodule
if [ ! -d "third-party/cline" ]; then
    echo "📦 Adding Cline as git submodule..."
    git submodule add https://github.com/cline/cline.git third-party/cline
    git submodule update --init --recursive
else
    echo "✅ Cline submodule already exists"
fi

# 2. 创建必要的目录
mkdir -p public/cline-webview
mkdir -p src/components/ClineWebView
mkdir -p src/extensions/cline

echo "✅ Cline setup completed!"
