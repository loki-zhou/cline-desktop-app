#!/bin/bash

echo "🔨 Building Cline webview-ui..."

# 检查 Cline 子模块是否存在
if [ ! -d "third-party/cline" ]; then
    echo "❌ Cline submodule not found. Please run setup-cline.sh first."
    exit 1
fi

# 进入 Cline 子模块
cd third-party/cline

# 检查是否需要安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 Installing Cline dependencies..."
    npm install
fi

# 构建 cline-core (standalone)
echo "🏗️ Building cline-core standalone..."
npm run compile-standalone

# 进入 webview-ui 目录
cd webview-ui

# 检查是否需要安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 Installing webview-ui dependencies..."
    npm install
fi

# 构建 webview-ui
echo "🏗️ Building webview-ui..."
npm run build

# 复制构建产物到 public 目录
echo "📋 Copying build artifacts..."
mkdir -p ../../public/cline-webview
cp -r build/* ../../public/cline-webview/

echo "✅ Cline build completed successfully!"

# 返回到项目根目录
cd ../..

echo "🎉 Ready to use Cline in Desktop!"
