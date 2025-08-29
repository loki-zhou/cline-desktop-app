# 🤖 Cline 集成说明

本文档说明如何在 Desktop 项目中使用 Cline AI 助手。

## 🚀 快速开始

### 1. 设置 Cline 子模块

```bash
# 设置 Cline 集成
npm run setup:cline
```

### 2. 构建 Cline

```bash
# 构建 Cline webview-ui
npm run build:cline
```

### 3. 启动应用

```bash
# 开发模式
npm run tauri:dev

# 或者生产构建
npm run tauri:build
```

## 📋 使用方法

1. 启动 Desktop 应用
2. 在右侧边栏点击 🤖 Cline 图标
3. 点击 "启动 Cline" 按钮
4. 等待 Cline AI 助手加载完成
5. 开始使用 AI 编程功能

## 🛠️ 开发说明

### 项目结构

```
desktop/
├── third-party/cline/          # Cline 子模块
├── public/cline-webview/       # Cline 构建产物
├── src/
│   ├── components/ClineWebView/ # Cline 集成组件
│   └── extensions/cline/        # Cline 扩展
├── src-tauri/src/
│   └── cline_bridge.rs         # Cline 后端桥接
└── scripts/
    ├── setup-cline.sh          # 设置脚本
    └── build-cline.sh          # 构建脚本
```

### 开发工作流

1. **修改 Cline 配置**：编辑 `third-party/cline/` 中的文件
2. **重新构建**：运行 `npm run build:cline`
3. **测试**：运行 `npm run tauri:dev`

### 更新 Cline

```bash
# 更新 Cline 子模块到最新版本
cd third-party/cline
git pull origin main
cd ../..

# 重新构建
npm run build:cline
```

## 🔧 故障排除

### 问题 1：Cline 启动失败

**解决方案**：
1. 确保已安装 Node.js
2. 检查 `third-party/cline/dist-standalone/` 目录是否存在
3. 运行 `npm run build:cline` 重新构建

### 问题 2：WebView 无法加载

**解决方案**：
1. 检查 `public/cline-webview/` 目录是否存在构建文件
2. 确保 Tauri 配置正确
3. 检查浏览器控制台错误信息

### 问题 3：gRPC 通信失败

**解决方案**：
1. 检查 Cline 核心服务是否正常启动
2. 查看 Tauri 日志输出
3. 确认端口 26040 和 26041 未被占用

## 📚 相关链接

- [Cline 官方仓库](https://github.com/cline/cline)
- [Tauri 文档](https://tauri.app/)
- [Desktop 项目文档](../README.md)
