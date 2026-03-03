# 🤖 AI编程概念工坊

> 40个核心概念，系统掌握AI编程，从入门到实战

## 简介

AI编程概念工坊是一个交互式知识学习网站，系统梳理了 **40个AI编程核心知识点**，涵盖大语言模型、提示词工程、Agentic Coding、MCP工具调用、RAG检索增强等前沿技术，帮助开发者快速掌握AI时代的编程新范式。

## 功能特性

- **📖 系统学习** — 40个知识点按7大主题分类，循序渐进
- **🃏 闪卡复习** — 卡片式记忆法，高效巩固所学
- **📑 知识索引** — 按主题浏览，快速定位知识点
- **📊 学习进度** — 追踪学习状态，掌握学习节奏
- **📱 PWA支持** — 支持离线访问，随时随地学习

## 知识覆盖

涵盖 **7大主题分类**：AI基础概念、提示词工程、Agent开发、工具链、项目管理等核心方向，每日仅需10分钟即可精进。

## 技术栈

- 纯前端实现（HTML + CSS + JavaScript）
- ES6 模块化架构
- PWA（Service Worker + Manifest）
- 响应式设计，适配移动端

## 快速开始

```bash
# 克隆项目
git clone https://github.com/bellchen/learn-aiword.git

# 使用任意静态服务器启动
cd learn-aiword
npx serve .
```

## 项目结构

```
learn-aiword/
├── index.html          # 首页
├── learn.html          # 学习页
├── flashcard.html      # 闪卡复习页
├── roots.html          # 知识索引页
├── root-detail.html    # 索引详情页
├── progress.html       # 学习进度页
├── css/
│   └── minimal.css     # 样式文件
├── js/
│   ├── siteConfig.js   # 站点配置
│   ├── storage.js      # 本地存储管理
│   ├── wordData.js     # 数据入口
│   └── wordData_part*.js  # 知识点数据（4个分片）
├── manifest.json       # PWA配置
└── sw.js               # Service Worker
```

## 许可证

MIT
